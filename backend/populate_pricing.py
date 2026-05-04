import os
import django
import sys

# Setup Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'kabadiman.settings')
django.setup()

from pricing.models import ScrapCategory, ScrapItem

rates_data = [
    {
        'category': 'Paper',
        'items': [
            {'name': 'Books', 'price': 8, 'unit': 'kg'},
            {'name': 'Carton', 'price': 7, 'unit': 'kg'},
            {'name': 'Newspaper', 'price': 9, 'unit': 'kg'},
            {'name': 'Magazines', 'price': 2, 'unit': 'kg'},
        ],
    },
    {
        'category': 'Plastic',
        'items': [
            {'name': 'Mix Plastic', 'price': 6, 'unit': 'kg'},
            {'name': 'Hard Plastic', 'price': 2, 'unit': 'kg'},
        ],
    },
    {
        'category': 'Metal',
        'items': [
            {'name': 'Iron', 'price': 22, 'unit': 'kg'},
            {'name': 'Steel', 'price': 35, 'unit': 'kg'},
            {'name': 'Tin', 'price': 13, 'unit': 'kg'},
            {'name': 'Copper Wire', 'price': 250, 'unit': 'kg'},
            {'name': 'Copper', 'price': 550, 'unit': 'kg'},
            {'name': 'Brass', 'price': 320, 'unit': 'kg'},
            {'name': 'Aluminium', 'price': 110, 'unit': 'kg'},
        ],
    },
    {
        'category': 'E-Waste (KG Based)',
        'items': [
            {'name': 'E-waste', 'price': 20, 'unit': 'kg'},
            {'name': 'Geyser', 'price': 25, 'unit': 'kg'},
            {'name': 'Inverter Battery', 'price': 30, 'unit': 'range', 'min': 30, 'max': 70}, # 30-70
            {'name': 'Printer', 'price': 13, 'unit': 'kg'},
        ],
    },
    {
        'category': 'E-Waste (Per Piece)',
        'items': [
            {'name': 'Washing Machine', 'price': 300, 'unit': 'piece'},
            {'name': 'UPS', 'price': 80, 'unit': 'piece'},
            {'name': 'Laptop', 'price': 100, 'unit': 'range', 'min': 100, 'max': 200}, # 100-200
            {'name': 'TV (CRT)', 'price': 50, 'unit': 'piece'},
            {'name': 'TV (LCD/LED)', 'price': 50, 'unit': 'piece'},
            {'name': 'Refrigerator (Double Door)', 'price': 450, 'unit': 'piece'},
            {'name': 'Refrigerator (Single Door)', 'price': 300, 'unit': 'piece'},
            {'name': 'CPU', 'price': 250, 'unit': 'piece'},
            {'name': 'Monitor (CRT)', 'price': 100, 'unit': 'piece'},
            {'name': 'Monitor (LCD/LED)', 'price': 50, 'unit': 'piece'},
        ],
    },
]

print("Starting pricing population...")

for cat_data in rates_data:
    cat, created = ScrapCategory.objects.get_or_create(name=cat_data['category'])
    if created:
        print(f"Created category: {cat.name}")
    
    for item_data in cat_data['items']:
        # If item already exists in this category, we just update it
        item, created = ScrapItem.objects.get_or_create(
            category=cat,
            name=item_data['name'],
            defaults={
                'price_type': item_data['unit'],
                'user_price': item_data['price'],
                'partner_price': item_data['price'] * 1.1, # Mock partner price as slightly higher initially
                'user_price_min': item_data.get('min'),
                'user_price_max': item_data.get('max'),
                'partner_price_min': item_data.get('min'),
                'partner_price_max': item_data.get('max'),
            }
        )
        if not created:
            # Update existing item to match screenshot
            item.price_type = item_data['unit']
            item.user_price = item_data['price']
            item.user_price_min = item_data.get('min')
            item.user_price_max = item_data.get('max')
            if item.partner_price == 0:
                item.partner_price = item_data['price'] * 1.1
            item.save()
            print(f"Updated item: {item.name}")
        else:
            print(f"Created item: {item.name}")

print("Successfully populated all items!")
