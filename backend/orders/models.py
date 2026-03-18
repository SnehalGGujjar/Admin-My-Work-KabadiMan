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

    # customer info
    customer_name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)
    address = models.TextField(default="N/A")
    city = models.CharField(max_length=100, null=True, blank=True)

    # scrap info
    scrap_type = models.CharField(max_length=100)
    weight = models.FloatField(default=0)
    price = models.FloatField(default=0)

    # 🔥 STATUS FLOW
    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default='assigned'
    )

    # 🔥 PARTNER LINK
    assigned_partner = models.ForeignKey(
        'partners.Partner',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    # 🔥 OTP SYSTEM
    otp = models.CharField(max_length=4, null=True, blank=True)
    otp_verified = models.BooleanField(default=False)
    otp_created_at = models.DateTimeField(null=True, blank=True)

    # 🔥 INVOICE
    invoice_amount = models.FloatField(null=True, blank=True)
    admin_approved = models.BooleanField(default=False)

    # 🔥 TIMESTAMPS (FLOW TRACKING)
    assigned_at = models.DateTimeField(null=True, blank=True)
    on_the_way_at = models.DateTimeField(null=True, blank=True)
    arrived_at = models.DateTimeField(null=True, blank=True)
    collection_started_at = models.DateTimeField(null=True, blank=True)
    invoice_submitted_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    # system timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Order {self.order_id}"

customer_name = models.CharField(max_length=100, default="N/A")
phone = models.CharField(max_length=15, default="0000000000")
address = models.TextField(default="N/A")
city = models.CharField(max_length=100, default="N/A")

scrap_type = models.CharField(max_length=100, default="general")
weight = models.FloatField(default=0)
price = models.FloatField(default=0)