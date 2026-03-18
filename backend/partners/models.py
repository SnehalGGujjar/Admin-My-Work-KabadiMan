# from django.db import models


# class Partner(models.Model):

#     partner_id = models.BigAutoField(primary_key=True)

#     full_name = models.CharField(max_length=120)

#     phone_number = models.CharField(max_length=15, unique=True)

#     email = models.EmailField(unique=True, null=True, blank=True)

#     vehicle_type = models.CharField(max_length=50)

#     is_active = models.BooleanField(default=True)

#     is_verified = models.BooleanField(default=False)

#     rating = models.FloatField(default=0)

#     created_at = models.DateTimeField(auto_now_add=True)

#     updated_at = models.DateTimeField(auto_now=True)

#     def __str__(self):
#         return self.full_name

from django.db import models

class Partner(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15, unique=True)

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name