from django.conf import settings
from django.db import models


class Goal(models.Model):
    GOAL_TYPES = [
        ("weight_loss", "Weight Loss"),
        ("weight_gain", "Weight Gain"),
        ("muscle_gain", "Muscle Gain"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="goals"
    )

    goal_type = models.CharField(
        max_length=20,
        choices=GOAL_TYPES
    )

    start_weight = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    target_weight = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    target_date = models.DateField()

    is_completed = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def progress_percentage(self):
        latest_weight = (
            self.user.weight_entries
            .order_by("-recorded_at")
            .first()
        )

        if not latest_weight:
            return 0

        total_needed = abs(
            self.start_weight - self.target_weight
        )

        completed = abs(
            self.start_weight - latest_weight.weight
        )

        return round(
            (completed / total_needed) * 100,
            2
        ) if total_needed else 100


    def __str__(self):
        return f"{self.user.username} - {self.goal_type}"


# WeightEntry model
class WeightEntry(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="weight_entries"
    )

    weight = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    recorded_at = models.DateField()

    class Meta:
        ordering = ["-recorded_at"]

    def __str__(self):
        return f"{self.user.username} - {self.weight}"