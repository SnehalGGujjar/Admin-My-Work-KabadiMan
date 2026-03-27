import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'kabadiman.settings')
django.setup()

from pricing.models import ScrapCategory, ScrapPrice

categories = [
    ("Plastic", 15.0),
    ("Paper", 10.0),
    ("Metal", 25.0),
    ("E-waste", 50.0),
    ("Other", 5.0),
    ("Newspaper", 12.0),
    ("Cardboard", 8.0)
]

for name, price in categories:
    cat, _ = ScrapCategory.objects.get_or_create(name=name)
    price_obj, created = ScrapPrice.objects.get_or_create(category=cat, defaults={'price_per_kg': price})
    if not created:
        price_obj.price_per_kg = price
        price_obj.save()

print("Categories and Prices populated successfully.")
