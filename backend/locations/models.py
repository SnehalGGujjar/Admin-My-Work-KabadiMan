from django.db import models
from accounts.models import Customer


class CustomerAddress(models.Model):

    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE
    )

    label = models.CharField(max_length=20)

    address_line1 = models.TextField()
    address_line2 = models.CharField(max_length=120, blank=True)

    city = models.CharField(max_length=80)
    state = models.CharField(max_length=80)
    pincode = models.CharField(max_length=10)

    latitude = models.DecimalField(max_digits=10, decimal_places=7)
    longitude = models.DecimalField(max_digits=10, decimal_places=7)

    is_default = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

