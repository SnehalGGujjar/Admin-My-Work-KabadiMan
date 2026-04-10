from django.urls import path
from . import views

urlpatterns = [
    path('user/', views.get_user_prices, name='get_user_prices'),
    path('partner/me/', views.get_partner_prices, name='get_partner_prices'),
]
