from django.contrib import admin
from .models import ScrapCategory, ScrapItem

admin.site.register(ScrapCategory)

@admin.register(ScrapItem)
class ScrapItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'price_type', 'user_price', 'partner_price', 'is_active', 'last_updated')
    list_editable = ('partner_price', 'is_active')
    list_filter = ('category', 'price_type', 'is_active')
    search_fields = ('name',)