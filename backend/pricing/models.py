from django.db import models


class ScrapCategory(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class ScrapPrice(models.Model):
    category = models.ForeignKey(ScrapCategory, on_delete=models.CASCADE, related_name='prices')
    name = models.CharField(max_length=100, default='')
    price_per_kg = models.FloatField()

    def __str__(self):
        return f"{self.category.name} / {self.name} - ₹{self.price_per_kg}"


class PriceUpdateRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    partner = models.ForeignKey('partners.Partner', on_delete=models.CASCADE)
    updated_prices = models.JSONField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Price update by {self.partner.name} - {self.status}"