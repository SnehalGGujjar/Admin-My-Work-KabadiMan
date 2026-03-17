# from django.contrib import admin

# # Register your models here.


from django.contrib import admin
from .models import Order

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'customer', 'status', 'city', 'created_at']
    list_filter = ['status', 'city']
    search_fields = ['id']