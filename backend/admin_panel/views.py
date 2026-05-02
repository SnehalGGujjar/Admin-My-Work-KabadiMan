from django.shortcuts import render
from django.utils import timezone
from django.db.models import Sum, Count, Avg, Q
from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from datetime import date, timedelta, datetime
from orders.models import Order, OrderItem
from partners.models import Partner, PartnerVehicle
import logging

logger = logging.getLogger(__name__)


# ─── Django template-based admin dashboard (legacy) ────────────────────────────
def dashboard(request):
    context = {
        "total_orders": Order.objects.count(),
        "completed_orders": Order.objects.filter(status='completed').count(),
        "total_partners": Partner.objects.count(),
    }
    return render(request, 'dashboard.html', context)


# ─── REST: Admin Login ──────────────────────────────────────────────────────────
@api_view(['POST'])
@permission_classes([AllowAny])
def admin_login(request):
    """
    POST /api/v1/admin/login/
    Body: { "username": "admin", "password": "..." }
    Returns JWT tokens for Django staff/superuser accounts.
    """
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({"error": "Username and password are required"}, status=400)

    try:
        user = User.objects.get(username=username)
    except User.DoesNotExist:
        return Response({"error": "Invalid credentials"}, status=401)

    if not user.check_password(password):
        return Response({"error": "Invalid credentials"}, status=401)

    if not (user.is_staff or user.is_superuser):
        return Response({"error": "Not authorized. Admin access only."}, status=403)

    refresh = RefreshToken.for_user(user)
    return Response({
        "message": "Login successful",
        "access_token": str(refresh.access_token),
        "refresh_token": str(refresh),
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "is_superuser": user.is_superuser,
        }
    })


# ─── REST: Dashboard / KPI Stats ────────────────────────────────────────────────
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    """
    GET /api/v1/admin/dashboard-stats/
    Returns all KPI data needed by the Next.js admin dashboard.
    """
    today = date.today()
    today_start = timezone.make_aware(datetime.combine(today, datetime.min.time()))
    today_end   = timezone.make_aware(datetime.combine(today, datetime.max.time()))

    # Today's order counts
    today_qs = Order.objects.filter(created_at__gte=today_start, created_at__lte=today_end)
    new_orders_today = today_qs.count()
    completed_today  = today_qs.filter(status='completed').count()
    cancelled_today  = today_qs.filter(status='cancelled').count()

    # Scheduled = has pickup_date set and is still pending/assigned
    scheduled_today = Order.objects.filter(
        pickup_date=today,
        status__in=['pending', 'assigned']
    ).count()

    # Ongoing = active statuses
    ongoing_orders = Order.objects.filter(
        status__in=['assigned', 'on_the_way', 'arrived', 'collecting']
    ).count()

    # Pending invoice approvals
    pending_invoice_approvals = Order.objects.filter(status='invoice_submitted').count()

    # Live / available partners
    live_partners = Partner.objects.filter(is_available=True).count()

    # Revenue
    today_revenue = Order.objects.filter(
        status='completed',
        completed_at__gte=today_start,
        completed_at__lte=today_end
    ).aggregate(rev=Sum('customer_amount'))['rev'] or 0

    total_revenue = Order.objects.filter(
        status='completed'
    ).aggregate(rev=Sum('customer_amount'))['rev'] or 0

    # GMV = total partner_amount paid out
    total_gmv = Order.objects.filter(
        status='completed'
    ).aggregate(gmv=Sum('partner_amount'))['gmv'] or 0

    # Total scrap weight collected
    total_weight = OrderItem.objects.filter(
        order__status='completed'
    ).aggregate(w=Sum('weight'))['w'] or 0

    total_orders = Order.objects.count()
    completed_orders = Order.objects.filter(status='completed').count()

    # Average order value
    avg_order_value = 0
    if completed_orders:
        avg_order_value = round(float(total_revenue) / completed_orders, 2)

    # Repeat customers (placed more than 1 order)
    from accounts.models import Customer
    try:
        repeat_customers = Customer.objects.annotate(
            order_count=Count('order__order_id')
        ).filter(order_count__gt=1).count()
        total_customers = Customer.objects.count()
        repeat_rate = round((repeat_customers / total_customers * 100), 1) if total_customers else 0

        # New leads today (customers who placed their first order today)
        leads_today = Customer.objects.filter(
            order__created_at__gte=today_start,
            order__created_at__lte=today_end,
        ).distinct().count()
    except Exception:
        repeat_customers = 0
        repeat_rate = 0.0
        leads_today = 0

    return Response({
        "new_orders_today": new_orders_today,
        "scheduled_orders_today": scheduled_today,
        "ongoing_orders": ongoing_orders,
        "completed_orders": completed_today,
        "cancelled_orders": cancelled_today,
        "live_partners": live_partners,
        "pending_invoice_approvals": pending_invoice_approvals,
        "today_revenue": float(today_revenue),
        "total_revenue": float(total_revenue),
        "gmv": float(total_gmv),
        "total_scrap_weight": float(total_weight),
        "total_orders": total_orders,
        "total_partners": Partner.objects.count(),
        "avg_order_value": avg_order_value,
        "repeat_orders": repeat_customers,
        "repeat_rate": repeat_rate,
        "leads": leads_today,
    })


# ─── REST: All Orders (Admin view) ──────────────────────────────────────────────
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_orders(request):
    """
    GET /api/v1/admin/orders/?status=pending
    Admin can view ALL orders (not filtered by user/partner).
    """
    status_filter = request.GET.get('status', None)
    limit = int(request.GET.get('limit', 200))

    qs = Order.objects.select_related('assigned_partner', 'customer', 'address').order_by('-created_at')

    if status_filter:
        qs = qs.filter(status=status_filter)

    qs = qs[:limit]

    data = []
    for order in qs:
        items = list(order.orderitem_set.values('id', 'scrap_type', 'weight', 'price_per_kg', 'total_price'))
        address_text = ""
        if order.address:
            address_text = order.address.address or ""
        elif order.latitude and order.longitude:
            address_text = f"Lat: {order.latitude}, Lng: {order.longitude}"

        data.append({
            "id": order.order_id,
            "order_id": order.order_id,
            # Primary fields
            "customer_name": order.customer_name,
            "phone": order.phone,
            # Aliases for frontend compatibility
            "user_name": order.customer_name,
            "user_phone": order.phone,
            "status": order.status,
            "pickup_date": str(order.pickup_date) if order.pickup_date else None,
            "time_slot": order.time_slot,
            "created_at": order.created_at,
            "address_text": address_text,
            "pickup_address": address_text,
            "latitude": order.latitude,
            "longitude": order.longitude,
            "items": items,
            "scrap_types": [i['scrap_type'] for i in items],
            "customer_amount": order.customer_amount,
            "partner_amount": order.partner_amount,
            "commission": order.commission,
            "otp": order.otp,
            # Alias: frontend references arrival_otp but model field is otp
            "arrival_otp": order.otp,
            "otp_verified": order.otp_verified,
            "admin_approved": order.admin_approved,
            "partner_name": order.assigned_partner.name if order.assigned_partner else None,
            "partner_id": order.assigned_partner.id if order.assigned_partner else None,
        })
    return Response(data)


# ─── REST: Assign Partner to Order (Admin) ──────────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_assign_partner(request, order_id):
    """
    POST /api/v1/admin/orders/<order_id>/assign/
    Body: { "partner_id": 5 }
    """
    partner_id = request.data.get('partner_id')
    if not partner_id:
        return Response({"error": "partner_id is required"}, status=400)
    try:
        order = Order.objects.get(order_id=order_id)
        partner = Partner.objects.get(id=partner_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)
    except Partner.DoesNotExist:
        return Response({"error": "Partner not found"}, status=404)

    order.assigned_partner = partner
    order.assigned_at = timezone.now()
    order.status = 'assigned'
    order.save()

    return Response({"message": f"Order {order_id} assigned to {partner.name}", "order_id": order_id})


# ─── REST: Approve Invoice (Admin) ──────────────────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_approve_invoice(request, order_id):
    """
    POST /api/v1/admin/orders/<order_id>/approve-invoice/
    Marks order as completed and credits payment.
    """
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

    if order.status != 'invoice_submitted':
        return Response({"error": f"Cannot approve. Current status: {order.status}"}, status=400)

    order.admin_approved = True
    order.status = 'completed'
    order.completed_at = timezone.now()
    order.save()

    return Response({"message": "Invoice approved and order completed.", "order_id": order_id})


# ─── REST: Reassign / Reset Order (Admin) ───────────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_reassign_order(request, order_id):
    """
    POST /api/v1/admin/orders/<order_id>/reassign/
    Body: { "partner_id": 5 } or { "reset_to_pending": true }
    """
    partner_id = request.data.get('partner_id')
    reset_to_pending = request.data.get('reset_to_pending', False)

    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

    if order.status == 'completed':
        return Response({"error": "Cannot reassign a completed order"}, status=400)

    # Allow cancelled orders to be restored to pending
    if order.status == 'cancelled' and not reset_to_pending:
        return Response({"error": "Cannot reassign a cancelled order. Use reset_to_pending to restore it."}, status=400)

    if reset_to_pending:
        order.status = 'pending'
        order.assigned_partner = None
        order.assigned_at = None
        order.on_the_way_at = None
        order.save()
        return Response({"message": "Order reset to pending", "status": "pending"})

    if partner_id:
        try:
            new_partner = Partner.objects.get(id=partner_id)
        except Partner.DoesNotExist:
            return Response({"error": "Partner not found"}, status=404)
        order.assigned_partner = new_partner
        order.assigned_at = timezone.now()
        order.status = 'assigned'
        order.save()
        return Response({"message": f"Order reassigned to {new_partner.name}", "status": "assigned"})

    return Response({"error": "Provide partner_id or reset_to_pending"}, status=400)


# ─── REST: Cancel Order (Admin) ─────────────────────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_cancel_order(request, order_id):
    """
    POST /api/v1/admin/orders/<order_id>/cancel/
    """
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

    if order.status in ['completed', 'cancelled']:
        return Response({"error": "Order already finalized"}, status=400)

    order.status = 'cancelled'
    order.save()
    return Response({"message": "Order cancelled"})


# ─── REST: All Partners (Admin) ─────────────────────────────────────────────────
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_partners(request):
    """
    GET /api/v1/admin/partners/?status=approved
    Returns full partner data for admin panel.
    """
    status_filter = request.GET.get('status', None)
    qs = Partner.objects.all().order_by('-created_at')
    if status_filter:
        qs = qs.filter(status=status_filter)

    data = []
    for p in qs:
        orders_count = Order.objects.filter(assigned_partner=p).count()
        completed_count = Order.objects.filter(assigned_partner=p, status='completed').count()

        vehicle_data = None
        try:
            v = p.vehicle
            vehicle_data = {
                "vehicle_type": v.vehicle_type,
                "vehicle_number": v.vehicle_number,
                "vehicle_model": v.vehicle_model,
                "rc_number": v.rc_number,
            }
        except PartnerVehicle.DoesNotExist:
            pass

        data.append({
            "id": p.id,
            "name": p.name,
            "phone": p.phone,
            "status": p.status,
            "is_available": p.is_available,
            "address": p.address,
            "city": p.city,
            "aadhaar_number": p.aadhaar_number,
            "pan": p.pan,
            "godown_address": p.godown_address,
            "license_number": p.license_number,
            "vehicle_number": p.vehicle_number,
            "vehicle": vehicle_data,
            "total_orders": orders_count,
            "completed_orders": completed_count,
            "created_at": p.created_at,
        })
    return Response(data)


# ─── REST: Approve Partner (Admin) ──────────────────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_approve_partner(request, partner_id):
    """POST /api/v1/admin/partners/<partner_id>/approve/"""
    try:
        partner = Partner.objects.get(id=partner_id)
    except Partner.DoesNotExist:
        return Response({"error": "Partner not found"}, status=404)

    partner.status = 'approved'
    partner.save()
    return Response({"message": f"Partner {partner.name} approved."})


# ─── REST: Reject Partner (Admin) ───────────────────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_reject_partner(request, partner_id):
    """POST /api/v1/admin/partners/<partner_id>/reject/"""
    try:
        partner = Partner.objects.get(id=partner_id)
    except Partner.DoesNotExist:
        return Response({"error": "Partner not found"}, status=404)

    partner.status = 'unverified'
    partner.save()
    return Response({"message": f"Partner {partner.name} rejected."})


# ─── REST: Toggle Partner Availability (Admin) ──────────────────────────────────
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def admin_toggle_partner(request, partner_id):
    """POST /api/v1/admin/partners/<partner_id>/toggle/"""
    try:
        partner = Partner.objects.get(id=partner_id)
    except Partner.DoesNotExist:
        return Response({"error": "Partner not found"}, status=404)

    partner.is_available = not partner.is_available
    partner.save()
    return Response({"message": "Availability toggled", "is_available": partner.is_available})


# ─── REST: Pricing (Admin) ──────────────────────────────────────────────────────
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_pricing(request):
    """GET /api/v1/admin/pricing/ — returns all scrap categories and items with prices"""
    try:
        from pricing.models import ScrapCategory, ScrapItem
        categories = ScrapCategory.objects.all()
        data = []
        for cat in categories:
            items = []
            for item in cat.items.all():
                items.append({
                    'id': item.id,
                    'name': item.name,
                    'price_type': item.price_type,
                    'user_price': float(item.user_price) if item.user_price else 0,
                    'user_price_min': float(item.user_price_min) if item.user_price_min else None,
                    'user_price_max': float(item.user_price_max) if item.user_price_max else None,
                    'is_active': item.is_active,
                })
            data.append({
                'id': cat.id,
                'category': cat.name,
                'items': items,
            })
        return Response(data)
    except Exception as e:
        logger.error(f"[admin_pricing] Error: {e}")
        return Response({"error": str(e)}, status=500)


@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def admin_update_pricing(request, item_id):
    """PATCH /api/v1/admin/pricing/<item_id>/"""
    try:
        from pricing.models import ScrapItem
        item = ScrapItem.objects.get(id=item_id)
    except Exception:
        return Response({"error": "Pricing item not found"}, status=404)

    data = request.data
    if 'user_price' in data:
        item.user_price = data['user_price']
    if 'is_active' in data:
        item.is_active = data['is_active']
    item.save()
    return Response({"message": "Price updated", "id": item.id, "user_price": float(item.user_price)})


# ─── REST: Customers (Admin) ────────────────────────────────────────────────────
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_customers(request):
    """GET /api/v1/admin/customers/"""
    try:
        from accounts.models import Customer
        customers = Customer.objects.all().order_by('-id')
        data = []
        for c in customers:
            orders_count = Order.objects.filter(customer=c).count()
            data.append({
                "id": c.id,
                "name": c.name,
                "phone": c.phone,
                "total_orders": orders_count,
            })
        return Response(data)
    except Exception as e:
        return Response({"error": str(e)}, status=500)


# ─── REST: Notifications (Admin broadcast) ──────────────────────────────────────
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_notifications(request):
    """GET /api/v1/admin/notifications/"""
    try:
        from notifications.models import Notification
        notifs = Notification.objects.select_related('user').order_by('-created_at')[:100]
        data = [{
            "id": n.id,
            "title": n.title,
            "body": n.body,
            "is_read": n.is_read,
            "created_at": n.created_at,
            "user": n.user.username if n.user else None,
        } for n in notifs]
        return Response(data)
    except Exception as e:
        return Response({"error": str(e), "message": "Notifications module not available"}, status=200)