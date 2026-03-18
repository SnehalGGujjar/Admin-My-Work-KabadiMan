from django.db import models


# class ScrapCategory(models.Model):

#     category_id = models.BigAutoField(primary_key=True)

#     name = models.CharField(max_length=100, unique=True)

#     description = models.TextField(blank=True)

#     is_active = models.BooleanField(default=True)

#     created_at = models.DateTimeField(auto_now_add=True)

#     updated_at = models.DateTimeField(auto_now=True)

#     def __str__(self):
#         return self.name
    

# class ScrapPrice(models.Model):

#     price_id = models.BigAutoField(primary_key=True)

#     category = models.ForeignKey(
#         ScrapCategory,
#         on_delete=models.CASCADE
#     )

#     price_per_kg = models.DecimalField(max_digits=10, decimal_places=2)

#     is_active = models.BooleanField(default=True)

#     created_at = models.DateTimeField(auto_now_add=True)

#     updated_at = models.DateTimeField(auto_now=True)

#     def __str__(self):
#         return f"{self.category.name} - {self.price_per_kg}"



class ScrapCategory(models.Model):
    name = models.CharField(max_length=100)

class ScrapPrice(models.Model):
    category = models.ForeignKey(ScrapCategory, on_delete=models.CASCADE)
    price_per_kg = models.FloatField()