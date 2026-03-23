from django.urls import path
from . import views

urlpatterns = [
    path('create/', views.create_order),
    path('assigned/', views.get_assigned_orders),
    path('<int:order_id>/assign/', views.assign_partner),
    path('<int:order_id>/on-the-way/', views.on_the_way),
    path('<int:order_id>/arrived/', views.arrived),
    path('<int:order_id>/verify-otp/', views.verify_otp),
    path('<int:order_id>/collect/', views.start_collection),
    path('<int:order_id>/invoice/', views.submit_invoice),
    path('<int:order_id>/approve/', views.approve_invoice),
    path('<int:order_id>/', views.get_order),
    path('', views.get_orders),
    
]