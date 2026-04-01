import logging

from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Order

logger = logging.getLogger(__name__)


@receiver(post_save, sender=Order)
def track_order_status_change(sender, instance, created, **kwargs):
    from .models import OrderStatusHistory

    if created:
        OrderStatusHistory.objects.create(order=instance, status=instance.status)
        logger.info(
            f"[SIGNAL] Order {instance.order_id} created with status: {instance.status}"
        )
        return

    previous_status = getattr(instance, "_previous_status", None)

    if previous_status and previous_status != instance.status:
        OrderStatusHistory.objects.create(order=instance, status=instance.status)
        logger.info(
            f"[SIGNAL] Order {instance.order_id} status changed: {previous_status} -> {instance.status}"
        )


def set_order_status(order, new_status, user_type=None, user_id=None):
    """Helper function to set order status with tracking."""
    from django.utils import timezone

    previous_status = order.status

    if previous_status == new_status:
        return False, "Status unchanged"

    order._previous_status = previous_status
    order.status = new_status

    timestamp_fields = {
        "assigned": "assigned_at",
        "on_the_way": "on_the_way_at",
        "arrived": "arrived_at",
        "collecting": "collection_started_at",
        "invoice_submitted": "invoice_submitted_at",
        "completed": "completed_at",
    }

    if new_status in timestamp_fields:
        setattr(order, timestamp_fields[new_status], timezone.now())

    order.save()

    logger.info(
        f"[ORDER {order.order_id}] Status changed: {previous_status} -> {new_status}"
    )

    return True, f"Status changed from {previous_status} to {new_status}"
