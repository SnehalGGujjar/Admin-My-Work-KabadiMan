from django.db import models


class CustomerAddress(models.Model):
    customer = models.ForeignKey('accounts.Customer', on_delete=models.CASCADE)

    address = models.TextField()
    city = models.CharField(max_length=100)

    def __str__(self):
        return self.address