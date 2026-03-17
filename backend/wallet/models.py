from django.db import models
from partners.models import Partner


class PartnerWallet(models.Model):

    wallet_id = models.BigAutoField(primary_key=True)

    partner = models.OneToOneField(
        Partner,
        on_delete=models.CASCADE
    )

    balance = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Wallet of {self.partner.full_name}"
    
class WalletTransaction(models.Model):

    TRANSACTION_TYPES = [
        ("credit", "Credit"),
        ("debit", "Debit"),
    ]

    transaction_id = models.BigAutoField(primary_key=True)

    wallet = models.ForeignKey(
        PartnerWallet,
        on_delete=models.CASCADE
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    transaction_type = models.CharField(
        max_length=10,
        choices=TRANSACTION_TYPES
    )

    description = models.CharField(max_length=255)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.transaction_type} - {self.amount}"