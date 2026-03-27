from django.urls import path
from . import views

urlpatterns = [
    path('save-address/', views.save_address, name='save_address'),
]
