from django.db import models

class CustomerAddress(models.Model):
    address = models.TextField()
    city = models.CharField(max_length=100)

    def __str__(self):
        return self.city