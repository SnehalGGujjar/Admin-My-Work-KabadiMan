from django.urls import path
from . import views

urlpatterns = [
    path('<int:partner_id>/create/', views.create_wallet),
    path('<int:partner_id>/', views.get_wallet),
    path('<int:partner_id>/credit/', views.credit_wallet),
    path('<int:partner_id>/debit/', views.debit_wallet),
]