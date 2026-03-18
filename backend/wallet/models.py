from django.db import models


class PartnerWallet(models.Model):
    partner = models.ForeignKey('partners.Partner', on_delete=models.CASCADE)
    balance = models.FloatField(default=0)

    def __str__(self):
        return f"{self.partner.name} Wallet"


class WalletTransaction(models.Model):
    wallet = models.ForeignKey(PartnerWallet, on_delete=models.CASCADE)

    amount = models.FloatField()

    # 🔥 FLEXIBLE (NO RESTRICTION FOR NOW)
    transaction_type = models.CharField(max_length=50)

    # 🔥 LINK TO ORDER (IMPORTANT FOR TRACKING)
    order = models.ForeignKey(
        'orders.Order',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.transaction_type} - {self.amount}"