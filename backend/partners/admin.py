from django.contrib import admin
from .models import Partner, PartnerVehicle
from pricing.models import PartnerScrapPrice

class PartnerScrapPriceInline(admin.TabularInline):
    model = PartnerScrapPrice
    extra = 0
    fields = ('scrap_item', 'price_type', 'price', 'price_min', 'price_max')
    readonly_fields = ('scrap_item', 'price_type')
    can_delete = False
    
    def has_add_permission(self, request, obj=None):
        return False
    
@admin.register(Partner)
class PartnerAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'phone', 'is_available', 'city', 'status']
    list_filter = ('status',)
    actions = ['approve_partners']
    inlines = [PartnerScrapPriceInline]

    def approve_partners(self, request, queryset):
        queryset.update(status='approved')
    approve_partners.short_description = "Approve selected partners"

@admin.register(PartnerVehicle)
class PartnerVehicleAdmin(admin.ModelAdmin):
    list_display = ['id', 'partner', 'vehicle_type', 'vehicle_number']