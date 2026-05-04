from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User
from orders.models import Order
from .models import Notification

@receiver(post_save, sender=Order)
def order_status_notification(sender, instance, created, **kwargs):
    # Only create notifications for certain statuses to avoid spam
    if created:
        return  # Or create a 'new order' notification

    # We track status changes. Wait, we don't have old_status easily available in post_save
    # without a tracker. For now, we'll just log invoice_submitted and cancelled
    admin_user = User.objects.filter(is_superuser=True).first()
    
    if instance.status == 'invoice_submitted':
        # Create an admin notification
        Notification.objects.create(
            user=admin_user,
            title="Invoice Submitted",
            body=f"Partner {instance.assigned_partner.name if instance.assigned_partner else 'unknown'} submitted an invoice for Order #{instance.order_id}. Pending approval."
        )
    elif instance.status == 'cancelled':
        Notification.objects.create(
            user=admin_user,
            title="Order Cancelled",
            body=f"Order #{instance.order_id} has been cancelled."
        )
