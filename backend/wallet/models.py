# from django.db import models
# from partners.models import Partner


# class Wallet(models.Model):
#     partner = models.OneToOneField(Partner, on_delete=models.CASCADE)
#     balance = models.DecimalField(max_digits=10, decimal_places=2, default=0)

#     def __str__(self):
#         return f"{self.partner.name} Wallet"


# class WalletTransaction(models.Model):
#     TRANSACTION_TYPE = [
#         ('credit', 'Credit'),
#         ('debit', 'Debit'),
#     ]

#     wallet = models.ForeignKey(Wallet, on_delete=models.CASCADE)
#     amount = models.DecimalField(max_digits=10, decimal_places=2)
#     transaction_type = models.CharField(max_length=10, choices=TRANSACTION_TYPE)
#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"{self.transaction_type} - {self.amount}"