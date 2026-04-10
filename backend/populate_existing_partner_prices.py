import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'kabadiman.settings')
django.setup()

from partners.models import Partner
from pricing.models import ScrapItem, PartnerScrapPrice

def run():
    partners = Partner.objects.all()
    items = ScrapItem.objects.filter(is_active=True)
    created_count = 0

    for partner in partners:
        for item in items:
            _, created = PartnerScrapPrice.objects.get_or_create(
                partner=partner,
                scrap_item=item,
                defaults={
                    'price_type': item.price_type,
                    'price': item.partner_price,
                    'price_min': item.partner_price_min,
                    'price_max': item.partner_price_max,
                }
            )
            if created:
                created_count += 1

    print(f"Successfully backfilled {created_count} prices for existing partners.")

if __name__ == '__main__':
    run()
