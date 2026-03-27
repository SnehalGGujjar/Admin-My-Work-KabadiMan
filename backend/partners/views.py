from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Partner, PartnerVehicle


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


# 4️⃣ GET PARTNER PROFILE (authenticated)
@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def partner_profile(request):
    partner = Partner.objects.filter(phone=request.user.username).first()
    if not partner:
        return Response({"error": "Partner not found"}, status=404)

    if request.method == 'GET':
        vehicle_data = None
        try:
            v = partner.vehicle
            vehicle_data = {
                "vehicle_type": v.vehicle_type,
                "vehicle_number": v.vehicle_number,
                "vehicle_model": v.vehicle_model,
                "rc_number": v.rc_number,
            }
        except PartnerVehicle.DoesNotExist:
            pass

        return Response({
            "id": partner.id,
            "name": partner.name,
            "phone": partner.phone,
            "address": partner.address,
            "city": partner.city,
            "aadhaar": partner.aadhaar,
            "pan": partner.pan,
            "godown_address": partner.godown_address,
            "license_number": partner.license_number,
            "is_available": partner.is_available,
            "vehicle": vehicle_data,
        })

    # PUT — update profile
    data = request.data
    if 'name' in data:
        partner.name = data['name']
    if 'address' in data:
        partner.address = data['address']
    if 'city' in data:
        partner.city = data['city']
    if 'aadhaar' in data:
        partner.aadhaar = data['aadhaar']
    if 'pan' in data:
        partner.pan = data['pan']
    if 'godown_address' in data:
        partner.godown_address = data['godown_address']
    if 'license_number' in data:
        partner.license_number = data['license_number']
    partner.save()

    return Response({"message": "Profile updated"})


# 5️⃣ UPDATE VEHICLE DETAILS
@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_vehicle(request):
    partner = Partner.objects.filter(phone=request.user.username).first()
    if not partner:
        return Response({"error": "Partner not found"}, status=404)

    vehicle, _ = PartnerVehicle.objects.get_or_create(partner=partner)
    data = request.data
    if 'vehicle_type' in data:
        vehicle.vehicle_type = data['vehicle_type']
    if 'vehicle_number' in data:
        vehicle.vehicle_number = data['vehicle_number']
    if 'vehicle_model' in data:
        vehicle.vehicle_model = data['vehicle_model']
    if 'rc_number' in data:
        vehicle.rc_number = data['rc_number']
    vehicle.save()

    return Response({"message": "Vehicle details updated"})
