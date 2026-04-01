from django.urls import path
from . import views

urlpatterns = [
    path('save-address/', views.save_address, name='save_address'),
    path('addresses/', views.get_addresses, name='get_addresses'),
    path('default-address/', views.get_default_address, name='get_default_address'),
    path('addresses/<int:address_id>/', views.update_address, name='update_address'),
]
