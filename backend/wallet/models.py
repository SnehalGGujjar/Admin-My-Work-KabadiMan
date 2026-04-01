from django.db import models


class PartnerWallet(models.Model):
    partner = models.OneToOneField('partners.Partner', on_delete=models.CASCADE)
    balance = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    def __str__(self):
        return f"{self.partner.name} Wallet"


class WalletTransaction(models.Model):
    TRANSACTION_TYPES = [
        ('credit', 'Credit'),
        ('debit', 'Debit'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    wallet = models.ForeignKey(PartnerWallet, on_delete=models.CASCADE, related_name='transactions')

    amount = models.DecimalField(max_digits=10, decimal_places=2)

    transaction_type = models.CharField(max_length=10, choices=TRANSACTION_TYPES)

    payment_method = models.CharField(max_length=20, null=True, blank=True)

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='approved')

    description = models.CharField(max_length=255, null=True, blank=True)

    screenshot = models.ImageField(upload_to='wallet_screenshots/', null=True, blank=True)

    order = models.ForeignKey(
        'orders.Order',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.transaction_type} - {self.amount}"