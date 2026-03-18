# from django.db import models

# class Customer(models.Model):

#     customer_id = models.BigAutoField(primary_key=True)

#     phone_number = models.CharField(max_length=15, unique=True)
#     full_name = models.CharField(max_length=120, blank=True)
#     email = models.EmailField(unique=True, null=True, blank=True)

#     profile_photo_url = models.TextField(blank=True)

#     referral_code = models.CharField(max_length=20, unique=True, null=True)

#     referred_by = models.ForeignKey(
#         "self",
#         on_delete=models.SET_NULL,
#         null=True,
#         blank=True
#     )

#     marketing_channel = models.CharField(max_length=60, blank=True)

#     is_active = models.BooleanField(default=True)
#     is_phone_verified = models.BooleanField(default=False)

#     total_orders = models.IntegerField(default=0)

#     created_at = models.DateTimeField(auto_now_add=True)
#     updated_at = models.DateTimeField(auto_now=True)