from django.urls import path
from . import views

urlpatterns = [
    path('create/', views.create_partner),
    path('all/', views.get_partners),
    path('profile/', views.partner_profile),
    path('vehicle/', views.update_vehicle),
    path('<int:partner_id>/toggle/', views.toggle_availability),
]