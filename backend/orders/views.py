from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.utils import timezone
from .models import Order
import random


# 1️⃣ CREATE ORDER
@api_view(['POST'])
def create_order(request):
    data = request.data
    order = Order.objects.create(
        customer_name=data.get('customer_name'),
        phone=data.get('phone'),
        status='assigned'
    )
    return Response({"message": "Order created", "order_id": order.order_id})


# 2️⃣ ASSIGN PARTNER
@api_view(['POST'])
def assign_partner(request, order_id):
    order = Order.objects.get(order_id=order_id)

    order.assigned_partner_id = request.data.get('partner_id')
    order.assigned_at = timezone.now()
    order.status = 'assigned'
    order.save()

    return Response({"message": "Partner assigned"})


# 3️⃣ ON THE WAY
@api_view(['POST'])
def on_the_way(request, order_id):
    order = Order.objects.get(order_id=order_id)

    order.status = 'on_the_way'
    order.on_the_way_at = timezone.now()
    order.save()

    return Response({"message": "On the way updated"})


# 4️⃣ ARRIVED + OTP GENERATE
@api_view(['POST'])
def arrived(request, order_id):
    order = Order.objects.get(order_id=order_id)

    otp = str(random.randint(1000, 9999))

    order.status = 'arrived'
    order.arrived_at = timezone.now()
    order.otp = otp
    order.otp_created_at = timezone.now()
    order.save()

    return Response({"otp": otp})  # later send via SMS


# 5️⃣ OTP VERIFY
@api_view(['POST'])
def verify_otp(request, order_id):
    order = Order.objects.get(order_id=order_id)

    if order.otp == request.data.get('otp'):
        order.otp_verified = True
        order.save()
        return Response({"message": "OTP verified"})
    
    return Response({"error": "Invalid OTP"})


# 6️⃣ START COLLECTION
@api_view(['POST'])
def start_collection(request, order_id):
    order = Order.objects.get(order_id=order_id)

    order.status = 'collecting'
    order.collection_started_at = timezone.now()
    order.save()

    return Response({"message": "Collection started"})


# 7️⃣ SUBMIT INVOICE
@api_view(['POST'])
def submit_invoice(request, order_id):
    order = Order.objects.get(order_id=order_id)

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
    order = Order.objects.get(order_id=order_id)

    order.admin_approved = True
    order.status = 'completed'
    order.completed_at = timezone.now()
    order.save()

    return Response({"message": "Order completed"})
# Create your views here.
