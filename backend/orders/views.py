from django.shortcuts import render
from locations import models
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils import timezone
from .models import Order
from wallet.models import PartnerWallet, WalletTransaction
from decimal import Decimal
import random



# @api_view(['POST'])
# def create_order(request):
#     data = request.data

#     if not data.get('customer_name') or not data.get('phone'):
#         return Response({"error": "Missing fields"}, status=400)

#     order = Order.objects.create(
#         customer_name=data.get('customer_name'),
#         phone=data.get('phone'),
#         scrap_types=data.get('scrapTypes'),
#         description=data.get('description'),
#         image=data.get('imageUri'),
#         pickup_date=data.get('date'),
#         time_slot=data.get('timeSlot'),
#         status='assigned'
#     )

#     return Response({"message": "Order created", "order_id": order.order_id}, status=201)
# 1️⃣ CREATE ORDER  
@api_view(['POST'])
def create_order(request):
    data = request.data

    if not data.get('customer_name') or not data.get('phone'):
        return Response({"error": "Missing fields"}, status=400)

    import json

    # 🔥 FIX 1: parse scrap_types properly
    scrap_types = data.get('scrap_types')
    if scrap_types:
        try:
            scrap_types = json.loads(scrap_types)
        except:
            scrap_types = None

    # 🔥 FIX 2: get image properly
    image = request.FILES.get('image')

    order = Order.objects.create(
        customer_name=data.get('customer_name'),
        phone=data.get('phone'),

        # ✅ FIXED FIELD NAMES
        scrap_types=scrap_types,
        description=data.get('description'),
        image=image,

        pickup_date=data.get('pickup_date'),
        time_slot=data.get('time_slot'),

        status='pending'
    )

    # return Response({
    #     "message": "Order created",
    #     "order_id": order.order_id
    # }, status=201)

    return Response({
    "message": "Order created",
    "order_id": order.order_id,
    "image": request.build_absolute_uri(order.image.url) if order.image else None
}, status=201)


# 2️⃣ ASSIGN PARTNER
@api_view(['POST'])
def assign_partner(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)

    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    partner_id = request.data.get('partner_id')
    if not partner_id:
        return Response({"error": "partner_id required"})

    order.assigned_partner_id = request.data.get('partner_id')
    order.assigned_at = timezone.now()
    order.status = 'assigned'
    order.save()

    return Response({"message": "Partner assigned"})
   

# 3️⃣ ON THE WAY
@api_view(['POST'])
def on_the_way(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    order.status = 'on_the_way'
    order.on_the_way_at = timezone.now()
    order.save()

    return Response({"message": "On the way updated"})


# 4️⃣ ARRIVED + OTP GENERATE
@api_view(['POST'])
def arrived(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    otp = str(random.randint(1000, 9999))

    order.status = 'arrived'
    order.arrived_at = timezone.now()
    order.otp = otp
    order.otp_created_at = timezone.now()
    order.save()

    return Response({"otp": otp})


# 5️⃣ OTP VERIFY
@api_view(['POST'])
def verify_otp(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    if order.otp_verified:
        return Response({"message": "Already verified"})

    if order.otp == request.data.get('otp'):
        order.otp_verified = True
        order.save()
        return Response({"message": "OTP verified"})

    return Response({"error": "Invalid OTP"})


# 6️⃣ START COLLECTION
@api_view(['POST'])
def start_collection(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    if not order.otp_verified:
        return Response({"error": "OTP not verified"})

    order.status = 'collecting'
    order.collection_started_at = timezone.now()
    order.save()

    return Response({"message": "Collection started"})


# 7️⃣ SUBMIT INVOICE
@api_view(['POST'])
def submit_invoice(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    order.customer_amount = request.data.get('customer_amount')
    order.partner_amount = request.data.get('partner_amount')
    order.commission = request.data.get('commission')

    order.status = 'invoice_submitted'
    order.invoice_submitted_at = timezone.now()
    order.save()

    return Response({"message": "Invoice submitted"})


# 8️⃣ ADMIN APPROVAL
@api_view(['POST'])
def approve_invoice(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"})

    if order.status != 'invoice_submitted':
        return Response({"error": "Invoice not submitted yet"})

    # 🔥 WALLET LOGIC STARTS HERE
    wallet, created = PartnerWallet.objects.get_or_create(
        partner_id=order.assigned_partner_id
    )

    commission = Decimal(order.commission or 0)

    wallet.balance -= commission
    wallet.save()

    WalletTransaction.objects.create(
        wallet=wallet,
        amount=commission,
        transaction_type='debit',
        payment_method='cash',
        order=order
    )
    # 🔥 WALLET LOGIC ENDS HERE

    # 🔥 COMPLETE ORDER
    order.admin_approved = True
    order.status = 'completed'
    order.completed_at = timezone.now()
    order.save()

    return Response({
        "message": "Order completed + commission deducted",
        "wallet_balance": wallet.balance
    })

@api_view(['GET'])
def get_order(request, order_id):
    try:
        order = Order.objects.get(order_id=order_id)

        return Response({
            "order_id": order.order_id,
            "status": order.status,
            "partner": order.assigned_partner.name if order.assigned_partner else None,
            "otp": order.otp,
        })
    except:
        return Response({"error": "Order not found"})
    
# 9️⃣ GET ORDERS (for partner app)
@api_view(['GET'])
def get_orders(request):
    orders = Order.objects.filter(status='pending')  # later we filter

    data = []
    for order in orders:
        data.append({
            "order_id": order.order_id,
            "customer_name": order.customer_name,
            "phone": order.phone,
            "scrap_types": order.scrap_types,
            "description": order.description,
            "pickup_date": order.pickup_date,
            "time_slot": order.time_slot,
            "status": order.status,
            "image": request.build_absolute_uri(order.image.url) if order.image else None
        })

    return Response(data)
   
#get assigned orders for partner
@api_view(['GET'])
def get_assigned_orders(request):
    partner_id = request.GET.get('partner_id')

    orders = Order.objects.filter(
        assigned_partner_id=partner_id,
        status='assigned'
    )

    data = []
    for order in orders:
        data.append({
            "order_id": order.order_id,
            "customer_name": order.customer_name,
            "scrap_types": order.scrap_types,
            "pickup_date": order.pickup_date,
            "time_slot": order.time_slot,
            "status": order.status
        })

    return Response(data)