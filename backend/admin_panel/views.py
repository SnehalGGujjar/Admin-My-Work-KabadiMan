from django.shortcuts import render
from orders.models import Order
from partners.models import Partner


def dashboard(request):
    context = {
        "total_orders": Order.objects.count(),
        "completed_orders": Order.objects.filter(status='completed').count(),
        "total_partners": Partner.objects.count(),
    }
    return render(request, 'dashboard.html', context)