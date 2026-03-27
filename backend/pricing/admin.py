from django.contrib import admin
from .models import ScrapCategory, ScrapPrice, PriceUpdateRequest

admin.site.register(ScrapCategory)
admin.site.register(ScrapPrice)
admin.site.register(PriceUpdateRequest)