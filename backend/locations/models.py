from django.db import models


class CustomerAddress(models.Model):
    customer = models.ForeignKey('accounts.Customer', on_delete=models.CASCADE)

    address = models.TextField()
    city = models.CharField(max_length=100)
    landmark = models.CharField(max_length=255, blank=True, null=True)
    pincode = models.CharField(max_length=20, blank=True, null=True)
    latitude = models.DecimalField(max_digits=20, decimal_places=15, null=True, blank=True)
    longitude = models.DecimalField(max_digits=20, decimal_places=15, null=True, blank=True)
    is_default = models.BooleanField(default=False)

    def __str__(self):
        return self.address