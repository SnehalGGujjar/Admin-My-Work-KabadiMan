from django.shortcuts import render
from locations import models
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.utils import timezone
from .models import Order, OrderItem
from wallet.models import PartnerWallet, WalletTransaction
from accounts.models import Customer
from partners.models import Partner
from locations.models import CustomerAddress
from decimal import Decimal
import random
import json


# 1️⃣ CREATE ORDER
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_order(request):
    data = request.data

    if not data.get("customer_name") or not data.get("phone"):
        return Response({"error": "Missing fields"}, status=400)

    scrap_items_raw = data.get("scrap_items")
    if scrap_items_raw:
        try:
            scrap_items = json.loads(scrap_items_raw)
        except:
            scrap_items = []
    else:
        # Fallback for old endpoints sending scrap_types list of strings
        scrap_types = data.get("scrap_types")
        scrap_items = []
        if scrap_types:
            try:
                types = json.loads(scrap_types)
                for t in types:
                    scrap_items.append({"scrap_type": t, "quantity": 0})
            except:
                pass

    image = request.FILES.get("image")

    customer = Customer.objects.filter(phone=request.user.username).first()

    # Link Customer Address & calculate coordinates
    address_obj = None
    flat_no = data.get("flat_no", "")
    street = data.get("street", "")
    landmark = data.get("landmark", "")
    address_text = f"{flat_no}, {street}, {landmark}".strip(", ")

    lat_str = data.get("latitude")
    lng_str = data.get("longitude")
    latitude = float(lat_str) if lat_str else None
    longitude = float(lng_str) if lng_str else None

    if customer:
        if flat_no and street:
            address_obj, _ = CustomerAddress.objects.get_or_create(
                customer=customer,
                address=address_text,
                defaults={
                    "city": data.get("city", "Mumbai"),
                    "landmark": landmark,
                    "latitude": latitude,
                    "longitude": longitude,
                },
            )
        else:
            # Auto-fetch default address if no address fields provided
            address_obj = CustomerAddress.objects.filter(
                customer=customer, is_default=True
            ).first()
            if not address_obj:
                address_obj = CustomerAddress.objects.filter(customer=customer).last()
            if address_obj:
                latitude = (
                    float(address_obj.latitude) if address_obj.latitude else latitude
                )
                longitude = (
                    float(address_obj.longitude) if address_obj.longitude else longitude
                )

    order = Order.objects.create(
        customer=customer,
        address=address_obj,
        customer_name=data.get("customer_name")
        or (customer.name if customer else "Unknown"),
        phone=data.get("phone") or request.user.username,
        description=data.get("description", ""),
        image=image,
        pickup_date=data.get("pickup_date"),
        time_slot=data.get("time_slot"),
        status="pending",
    )

    order.latitude = latitude
    order.longitude = longitude
    order.save()

    # Create OrderItems dynamically
    for item in scrap_items:
        OrderItem.objects.create(
            order=order,
            scrap_type=item.get("scrap_type", "Other"),
            weight=item.get("quantity", 0),
            price_per_kg=0.0,
            total_price=0.0,
        )

    return Response(
        {
            "message": "Order created",
            "order_id": order.order_id,
            "image": request.build_absolute_uri(order.image.url)
            if order.image
            else None,
        },
        status=201,
    )


# 2️⃣ ASSIGN PARTNER
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def assign_partner(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)

    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    # Usually a partner would self-assign, so we identify partner from request.user
    partner = Partner.objects.filter(phone=request.user.username).first()
    if not partner:
        # Fallback to request data if used by admin panel
        partner_id = request.data.get("partner_id")
        if not partner_id:
            return Response({"error": "partner_id required"})
        order.assigned_partner_id = partner_id
    else:
        order.assigned_partner = partner

    order.assigned_at = timezone.now()
    order.status = "assigned"
    order.save()

    return Response({"message": "Partner assigned"})


# 3️⃣ ON THE WAY
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def on_the_way(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    order.status = "on_the_way"
    order.on_the_way_at = timezone.now()
    order.save()

    return Response({"message": "On the way updated"})


# 4️⃣ ARRIVED + OTP GENERATE
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def arrived(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    otp = str(random.randint(1000, 9999))

    order.status = "arrived"
    order.arrived_at = timezone.now()
    order.otp = otp
    order.otp_created_at = timezone.now()
    order.save()

    return Response({"otp": otp})


# 5️⃣ OTP VERIFY
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def verify_otp(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    if order.otp_verified:
        return Response({"message": "Already verified"})

    if order.otp == request.data.get("otp"):
        order.otp_verified = True
        order.save()
        return Response({"message": "OTP verified"})

    return Response({"error": "Invalid OTP"})


# 6️⃣ START COLLECTION
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def start_collection(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    if not order.otp_verified:
        return Response({"error": "OTP not verified"})

    order.status = "collecting"
    order.collection_started_at = timezone.now()
    order.save()

    return Response({"message": "Collection started"})


# 7️⃣ SUBMIT INVOICE
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def submit_invoice(request, order_id):
    from pricing.models import ScrapPrice

    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    items_data = request.data.get("items", [])

    total_customer_amount = 0.0
    total_partner_amount = 0.0

    for item_data in items_data:
        scrap_type = item_data.get("scrap_type")
        weight = float(item_data.get("weight", 0))

        # Dynamically fetch pricing
        scrap_price_obj = ScrapPrice.objects.filter(
            category__name__iexact=scrap_type
        ).first()
        base_price = scrap_price_obj.price_per_kg if scrap_price_obj else 0.0

        partner_price = base_price * 1.2
        customer_price = base_price

        total_partner_price = partner_price * weight
        total_cust_price = customer_price * weight

        total_customer_amount += total_cust_price
        total_partner_amount += total_partner_price

        # Update or create the OrderItem
        order_item, created = OrderItem.objects.get_or_create(
            order=order,
            scrap_type=scrap_type,
            defaults={
                "weight": weight,
                "price_per_kg": base_price,
                "total_price": total_cust_price,
            },
        )
        if not created:
            order_item.weight = weight
            order_item.price_per_kg = base_price
            order_item.total_price = total_cust_price
            order_item.save()

    commission = total_partner_amount - total_customer_amount

    order.customer_amount = total_customer_amount
    order.partner_amount = total_partner_amount
    order.commission = commission

    order.status = "invoice_submitted"
    order.invoice_submitted_at = timezone.now()
    order.save()

    return Response(
        {
            "message": "Invoice submitted dynamically",
            "customer_amount": total_customer_amount,
            "partner_amount": total_partner_amount,
            "commission": commission,
        }
    )


# 8️⃣ ADMIN APPROVAL
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def approve_invoice(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    if order.status != "invoice_submitted":
        return Response({"error": "Invoice not submitted yet"})

    # WALLET LOGIC
    wallet, created = PartnerWallet.objects.get_or_create(
        partner_id=order.assigned_partner_id
    )

    commission = Decimal(order.commission or 0)

    wallet.balance -= commission
    wallet.save()

    WalletTransaction.objects.create(
        wallet=wallet,
        amount=commission,
        transaction_type="debit",
        payment_method="commission",
        description=f"Commission for order #{order.order_id}",
        order=order,
    )

    # COMPLETE ORDER
    order.admin_approved = True
    order.status = "completed"
    order.completed_at = timezone.now()
    order.save()

    return Response(
        {
            "message": "Order completed + commission deducted",
            "wallet_balance": wallet.balance,
        }
    )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def update_partner_location(request, order_id):
    lat = request.data.get("latitude")
    lng = request.data.get("longitude")

    try:
        order = Order.objects.get(order_id=order_id)

        # Reject unauthorized users
        if (
            order.assigned_partner
            and order.assigned_partner.phone != request.user.username
        ):
            return Response({"error": "Unauthorized user"}, status=403)

        order.partner_latitude = lat
        order.partner_longitude = lng
        order.save()

        return Response({"status": "location updated"})
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)


# TRACKING API — returns both user and partner coordinates
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_tracking(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

    # Get user coordinates from order or linked address
    user_lat = order.latitude
    user_lng = order.longitude
    if not user_lat and order.address:
        user_lat = float(order.address.latitude) if order.address.latitude else None
        user_lng = float(order.address.longitude) if order.address.longitude else None

    return Response(
        {
            "order_id": order.order_id,
            "status": order.status,
            "user_latitude": float(user_lat) if user_lat else None,
            "user_longitude": float(user_lng) if user_lng else None,
            "partner_latitude": order.partner_latitude,
            "partner_longitude": order.partner_longitude,
        }
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_order(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)

        items = []
        for item in order.orderitem_set.all():
            items.append(
                {
                    "id": item.id,
                    "scrap_type": item.scrap_type,
                    "weight": item.weight,
                    "price_per_kg": item.price_per_kg,
                    "total_price": item.total_price,
                }
            )

        # Build address text
        address_text = ""
        if order.address:
            address_text = order.address.address or ""
        elif order.latitude and order.longitude:
            address_text = f"Lat: {order.latitude}, Lng: {order.longitude}"

        return Response(
            {
                "order_id": order.order_id,
                "status": order.status,
                "customer_name": order.customer_name,
                "phone": order.phone,
                "pickup_date": order.pickup_date,
                "time_slot": order.time_slot,
                "address_text": address_text,
                "partner": order.assigned_partner.name
                if order.assigned_partner
                else None,
                "otp": order.otp,
                "latitude": order.latitude,
                "longitude": order.longitude,
                "partner_latitude": order.partner_latitude,
                "partner_longitude": order.partner_longitude,
                "customer_amount": order.customer_amount,
                "partner_amount": order.partner_amount,
                "commission": order.commission,
                "items": items,
                "scrap_types": [i["scrap_type"] for i in items],
            }
        )
    except Exception as e:
        return Response({"error": "Order not found"})


# 9. GET ORDERS (dynamic for partner vs user)
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_orders(request):
    user = request.user
    customer = Customer.objects.filter(phone=user.username).first()

    if customer:
        orders = Order.objects.filter(customer=customer).order_by("-created_at")
    else:
        orders = Order.objects.filter(status="pending").order_by("-created_at")

    data = []
    try:
        for order in orders:
            items = []
            for item in order.orderitem_set.all():
                items.append(
                    {
                        "id": item.id,
                        "scrap_type": item.scrap_type,
                        "weight": item.weight,
                        "price_per_kg": item.price_per_kg,
                        "total_price": item.total_price,
                    }
                )

            # Build address text
            address_text = ""
            if order.address:
                address_text = order.address.address or ""
            elif order.latitude and order.longitude:
                address_text = f"Lat: {order.latitude}, Lng: {order.longitude}"

            data.append(
                {
                    "id": order.order_id,
                    "order_id": order.order_id,
                    "customer_name": order.customer_name,
                    "phone": order.phone,
                    "scrap_types": [i["scrap_type"] for i in items],
                    "items": items,
                    "description": order.description,
                    "pickup_date": order.pickup_date,
                    "time_slot": order.time_slot,
                    "scheduled_date": order.pickup_date,
                    "status": order.status,
                    "created_at": order.created_at,
                    "latitude": order.latitude,
                    "longitude": order.longitude,
                    "address_text": address_text,
                    "customer_amount": order.customer_amount,
                    "partner_amount": order.partner_amount,
                    "commission": order.commission,
                    "image": request.build_absolute_uri(order.image.url)
                    if order.image and getattr(order.image, "name", None)
                    else None,
                }
            )
    except Exception as e:
        print("ERROR:", str(e))
        return Response({"error": str(e)}, status=500)

    return Response(data)


# Get assigned orders for partner
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_assigned_orders(request):
    partner = Partner.objects.filter(phone=request.user.username).first()
    if not partner:
        return Response({"error": "Partner not found"}, status=404)

    partner_id = partner.id

    orders = Order.objects.filter(
        assigned_partner_id=partner_id,
        status__in=[
            "pending",
            "assigned",
            "on_the_way",
            "arrived",
            "collecting",
            "invoice_submitted",
        ],
    ).order_by("-created_at")

    data = []
    for order in orders:
        items = []
        for item in order.orderitem_set.all():
            items.append(
                {
                    "id": item.id,
                    "scrap_type": item.scrap_type,
                    "weight": item.weight,
                    "price_per_kg": item.price_per_kg,
                    "total_price": item.total_price,
                }
            )

        # Build address text
        address_text = ""
        if order.address:
            address_text = order.address.address or ""
        elif order.latitude and order.longitude:
            address_text = f"Lat: {order.latitude}, Lng: {order.longitude}"

        data.append(
            {
                "order_id": order.order_id,
                "customer_name": order.customer_name,
                "phone": order.phone,
                "scrap_types": [i["scrap_type"] for i in items],
                "items": items,
                "pickup_date": order.pickup_date,
                "time_slot": order.time_slot,
                "status": order.status,
                "created_at": order.created_at,
                "scheduled_date": order.pickup_date,
                "latitude": order.latitude,
                "longitude": order.longitude,
                "address_text": address_text,
                "customer_amount": order.customer_amount,
                "partner_amount": order.partner_amount,
                "commission": order.commission,
            }
        )

    return Response(data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def reject_order(request, order_id):
    """Partner rejects/declines an available order."""
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)

    if order.status not in ("pending", "assigned"):
        return Response(
            {"error": "Only pending or assigned orders can be rejected"}, status=400
        )

    # Keep assigned_partner for history tracking
    order.status = "cancelled"
    order.save()

    return Response({"message": f"Order {order_id} rejected"})


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_order_history(request):
    """Returns completed and cancelled orders for the authenticated partner."""
    partner = Partner.objects.filter(phone=request.user.username).first()
    if not partner:
        partner_id = request.GET.get("partner_id")
    else:
        partner_id = partner.id

    status_filter = request.GET.get("status", "completed")

    orders = Order.objects.filter(
        assigned_partner_id=partner_id, status=status_filter
    ).order_by("-created_at")

    data = []
    for order in orders:
        items = []
        for item in order.orderitem_set.all():
            items.append(
                {
                    "scrap_type": item.scrap_type,
                    "weight": item.weight,
                }
            )

        data.append(
            {
                "order_id": order.order_id,
                "customer_name": order.customer_name,
                "scrap_types": [i["scrap_type"] for i in items]
                if items
                else order.scrap_types,
                "pickup_date": order.pickup_date,
                "time_slot": order.time_slot,
                "status": order.status,
                "created_at": order.created_at,
                "latitude": order.latitude,
                "longitude": order.longitude,
                "customer_amount": order.customer_amount,
                "partner_amount": order.partner_amount,
                "commission": order.commission,
            }
        )

    return Response(data)
