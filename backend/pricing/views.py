from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import ScrapCategory, ScrapPrice, PriceUpdateRequest
from partners.models import Partner


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_prices(request):
    categories = ScrapCategory.objects.all()
    data = []
    for cat in categories:
        items = []
        for price in cat.prices.all():
            items.append({
                'id': price.id,
                'name': price.name or cat.name,
                'price_per_kg': price.price_per_kg,
            })
        data.append({
            'category': cat.name,
            'category_id': cat.id,
            'items': items,
        })
    return Response(data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_price_update(request):
    partner = Partner.objects.filter(phone=request.user.username).first()
    if not partner:
        return Response({"error": "Partner not found"}, status=404)

    updated_prices = request.data.get('updated_prices', [])
    if not updated_prices:
        return Response({"error": "No prices provided"}, status=400)

    PriceUpdateRequest.objects.create(
        partner=partner,
        updated_prices=updated_prices,
    )

    return Response({"message": "Price update request submitted for admin approval"})
