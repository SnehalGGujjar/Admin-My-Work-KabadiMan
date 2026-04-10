import os
import django
from decimal import Decimal

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'kabadiman.settings')
django.setup()

from pricing.models import ScrapCategory, ScrapItem

# Ensure old price models are not accessed here

items_data = [
    # PAPER
    ("Paper", [
        ("Books", "kg", 8.0),
        ("Carton", "kg", 7.0),
        ("Newspaper", "kg", 9.0),
        ("Magazines", "kg", 2.0),
    ]),
    # PLASTIC
    ("Plastic", [
        ("Mix Plastic", "kg", 6.0),
        ("Hard Plastic", "kg", 2.0),
    ]),
    # METAL
    ("Metal", [
        ("Iron", "kg", 22.0),
        ("Steel", "kg", 35.0),
        ("Tin", "kg", 13.0),
        ("Copper Wire", "kg", 250.0),
        ("Copper", "kg", 550.0),
        ("Brass", "kg", 320.0),
        ("Aluminium", "kg", 110.0),
    ]),
    # E-WASTE (KG)
    ("E-Waste", [
        ("E-waste", "kg", 20.0),
        ("Geyser", "kg", 25.0),
        ("Printer", "kg", 13.0),
        ("Cooler", "kg", 8.0),
        ("Washing Machine", "piece", 300.0),
        ("UPS", "piece", 80.0),
        # Range type
        ("Laptop", "range", (100.0, 200.0)),
        ("TV (CRT)", "piece", 50.0),
        ("TV (LCD/LED)", "piece", 50.0),
        ("Refrigerator Double Door", "piece", 450.0),
        ("Refrigerator Single Door", "piece", 300.0),
        ("CPU", "piece", 250.0),
        ("Monitor CRT", "piece", 100.0),
        ("Monitor LCD/LED", "piece", 50.0),
    ]),
    # BATTERY
    ("Battery", [
        ("Inverter Battery", "range", (30.0, 70.0)),
    ])
]

# Wipe old if necessary, or just sync
for cat_name, items in items_data:
    cat, _ = ScrapCategory.objects.get_or_create(name=cat_name)
    
    for item_raw in items:
        if len(item_raw) == 3:
            name, p_type, price_info = item_raw
            
            user_price = 0
            user_price_min = None
            user_price_max = None
            
            partner_price = 0
            partner_price_min = None
            partner_price_max = None
            
            if p_type == 'range':
                user_price_min, user_price_max = price_info
                # Deduct 20% for partner range
                partner_price_min = float(user_price_min) * 0.8
                partner_price_max = float(user_price_max) * 0.8
            else:
                user_price = price_info
                partner_price = float(user_price) * 0.8
            
            ScrapItem.objects.update_or_create(
                category=cat,
                name=name,
                defaults={
                    'price_type': p_type,
                    'user_price': Decimal(user_price),
                    'user_price_min': Decimal(user_price_min) if user_price_min else None,
                    'user_price_max': Decimal(user_price_max) if user_price_max else None,
                    'partner_price': Decimal(partner_price),
                    'partner_price_min': Decimal(partner_price_min) if partner_price_min else None,
                    'partner_price_max': Decimal(partner_price_max) if partner_price_max else None,
                    'is_active': True
                }
            )

print("ScrapItems populated successfully.")
