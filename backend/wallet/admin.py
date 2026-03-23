from django.contrib import admin
from .models import PartnerWallet, WalletTransaction

admin.site.register(PartnerWallet)
admin.site.register(WalletTransaction)