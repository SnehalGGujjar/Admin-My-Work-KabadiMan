from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from accounts.models import Customer
from .models import CustomerAddress

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def save_address(request):
    try:
        customer = Customer.objects.filter(phone=request.user.username).first()
        if not customer:
            return Response({"error": "Customer not found"}, status=404)
        
        flat_no = request.data.get('flat_no', '')
        street = request.data.get('street', '')
        landmark = request.data.get('landmark', '')
        pincode = request.data.get('pincode', '')
        lat = request.data.get('latitude')
        lng = request.data.get('longitude')
        
        address_text = f"{flat_no}, {street}".strip(", ")
        
        address_obj, created = CustomerAddress.objects.update_or_create(
            customer=customer,
            address=address_text,
            defaults={
                'city': 'Mumbai',
                'landmark': landmark,
                'pincode': pincode,
                'latitude': float(lat) if lat else None,
                'longitude': float(lng) if lng else None
            }
        )
        return Response({"message": "Address saved successfully"})
    except Exception as e:
        return Response({"error": str(e)}, status=400)
