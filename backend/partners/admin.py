from django.contrib import admin
from .models import Partner, PartnerVehicle

@admin.register(Partner)
class PartnerAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'phone', 'is_available', 'city']

@admin.register(PartnerVehicle)
class PartnerVehicleAdmin(admin.ModelAdmin):
    list_display = ['id', 'partner', 'vehicle_type', 'vehicle_number']