from django.db import models

class PartnerWallet(models.Model):
    partner = models.ForeignKey('partners.Partner', on_delete=models.CASCADE)
    balance = models.FloatField(default=0)

    def __str__(self):
        return f"{self.partner.name} Wallet"


class WalletTransaction(models.Model):
    wallet = models.ForeignKey(PartnerWallet, on_delete=models.CASCADE)
    amount = models.FloatField()
    transaction_type = models.CharField(max_length=10)
    created_at = models.DateTimeField(auto_now_add=True)