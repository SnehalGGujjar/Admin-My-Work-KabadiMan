import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'kabadiman.settings')
django.setup()

from django.contrib.auth.models import User
from partners.models import Partner
from accounts.models import Customer

# 1. Create Partner Suresh
suresh_phone = '8888888888'
partner_user, _ = User.objects.get_or_create(username=suresh_phone)
partner, created = Partner.objects.get_or_create(
    phone=suresh_phone,
    defaults={'name': 'Suresh', 'status': 'approved', 'is_available': True}
)
if not created:
    partner.name = 'Suresh'
    partner.status = 'approved'
    partner.save()

print("Created Partner: Suresh. Phone:", suresh_phone)

# 2. Create Customer Siddhart
siddhart_phone = '9999999999'
customer_user, _ = User.objects.get_or_create(username=siddhart_phone)
customer, created = Customer.objects.get_or_create(
    phone=siddhart_phone,
    defaults={'name': 'Siddhart'}
)
if not created:
    customer.name = 'Siddhart'
    customer.save()

print("Created Customer: Siddhart. Phone:", siddhart_phone)
