from django.urls import path
from . import views

urlpatterns = [
    path('', views.get_prices, name='get_prices'),
    path('update-request/', views.submit_price_update, name='submit_price_update'),
]
