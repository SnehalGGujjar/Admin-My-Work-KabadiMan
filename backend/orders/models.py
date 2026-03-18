from django.db import models

class Order(models.Model):

    STATUS_CHOICES = [
        ('assigned', 'Assigned'),
        ('on_the_way', 'On The Way'),
        ('arrived', 'Arrived'),
        ('collecting', 'Collecting'),
        ('invoice_submitted', 'Invoice Submitted'),
        ('completed', 'Completed'),
    ]

    order_id = models.AutoField(primary_key=True)

    # ✅ FIXED (nullable to avoid migration issues)
    customer_name = models.CharField(max_length=100, null=True, blank=True)
    phone = models.CharField(max_length=15, null=True, blank=True)
    address = models.TextField(null=True, blank=True)
    city = models.CharField(max_length=100, null=True, blank=True)

    scrap_type = models.CharField(max_length=100, null=True, blank=True)
    weight = models.FloatField(default=0)
    price = models.FloatField(default=0)

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default='assigned'
    )

    assigned_partner = models.ForeignKey(
        'partners.Partner',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    otp = models.CharField(max_length=4, null=True, blank=True)
    otp_verified = models.BooleanField(default=False)
    otp_created_at = models.DateTimeField(null=True, blank=True)

    invoice_amount = models.FloatField(null=True, blank=True)
    admin_approved = models.BooleanField(default=False)

    assigned_at = models.DateTimeField(null=True, blank=True)
    on_the_way_at = models.DateTimeField(null=True, blank=True)
    arrived_at = models.DateTimeField(null=True, blank=True)
    collection_started_at = models.DateTimeField(null=True, blank=True)
    invoice_submitted_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.order_id}"


# ✅ RESTORE THESE (IMPORTANT — do NOT skip)
class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    scrap_type = models.CharField(max_length=100)
    weight = models.FloatField()
    price = models.FloatField()


class OrderStatusHistory(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    status = models.CharField(max_length=50)
    timestamp = models.DateTimeField(auto_now_add=True)