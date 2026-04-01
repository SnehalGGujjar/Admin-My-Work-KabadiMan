from django.contrib import admin
from .models import Partner, PartnerVehicle

@admin.register(Partner)
class PartnerAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'phone', 'is_available', 'city', 'status']
    list_filter = ('status',)
    actions = ['approve_partners']

    def approve_partners(self, request, queryset):
        queryset.update(status='approved')
    approve_partners.short_description = "Approve selected partners"

@admin.register(PartnerVehicle)
class PartnerVehicleAdmin(admin.ModelAdmin):
    list_display = ['id', 'partner', 'vehicle_type', 'vehicle_number']