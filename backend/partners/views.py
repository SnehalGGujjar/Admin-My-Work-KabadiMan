from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Partner


# 1️⃣ CREATE PARTNER
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_partner(request):
    data = request.data

    if not data.get('name') or not data.get('phone'):
        return Response({"error": "Missing fields"})

    partner = Partner.objects.create(
        name=data.get('name'),
        phone=data.get('phone')
    )

    return Response({"message": "Partner created", "id": partner.id})


# 2️⃣ GET ALL PARTNERS
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_partners(request):
    partners = Partner.objects.all()

    data = []
    for p in partners:
        data.append({
            "id": p.id,
            "name": p.name,
            "phone": p.phone,
            "is_available": p.is_available
        })

    return Response(data)


# 3️⃣ TOGGLE AVAILABILITY
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_availability(request, partner_id):
    try:
        partner = Partner.objects.get(phone=request.user.username)
    except Partner.DoesNotExist:
        return Response({"error": "Partner not found"})

    partner.is_available = not partner.is_available
    partner.save()

    return Response({
        "message": "Availability updated",
        "is_available": partner.is_available
    })
# Create your views here.
