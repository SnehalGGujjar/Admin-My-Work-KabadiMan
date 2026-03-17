from django.db import models
from accounts.models import Customer
from partners.models import Partner
from locations.models import CustomerAddress


class Order(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("assigned", "Assigned"),
        ("on_the_way", "Partner On The Way"),
        ("pickup_completed", "Pickup Completed"),
        ("payment_completed", "Payment Completed"),
        ("cancelled", "Cancelled"),
    ]

    order_id = models.BigAutoField(primary_key=True)

    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE
    )

    partner = models.ForeignKey(
        Partner,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    pickup_address = models.ForeignKey(
        CustomerAddress,
        on_delete=models.CASCADE
    )

    scheduled_time = models.DateTimeField()

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default="pending"
    )

    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.order_id}"
    
from pricing.models import ScrapCategory


class OrderItem(models.Model):

    item_id = models.BigAutoField(primary_key=True)

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE
    )

    scrap_category = models.ForeignKey(
        ScrapCategory,
        on_delete=models.CASCADE
    )

    weight_kg = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    price_per_kg = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    total_price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.order.order_id} - {self.scrap_category.name}"
    

from pricing.models import ScrapCategory


class OrderItem(models.Model):

    item_id = models.BigAutoField(primary_key=True)

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE
    )

    scrap_category = models.ForeignKey(
        ScrapCategory,
        on_delete=models.CASCADE
    )

    weight_kg = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    price_per_kg = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    total_price = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        # automatically calculate total price
        self.total_price = self.weight_kg * self.price_per_kg
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order {self.order.order_id} - {self.scrap_category.name}"

class OrderStatusHistory(models.Model):

    history_id = models.BigAutoField(primary_key=True)

    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE
    )

    status = models.CharField(
        max_length=30
    )

    changed_at = models.DateTimeField(
        auto_now_add=True
    )

    changed_by = models.CharField(
        max_length=100,
        blank=True
    )

    notes = models.TextField(
        blank=True
    )

    def __str__(self):
        return f"{self.order.order_id} - {self.status}"