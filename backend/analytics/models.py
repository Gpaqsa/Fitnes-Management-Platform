from django.conf import settings
from django.db import models


class DailyStatistic(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="daily_statistics"
    )

    date = models.DateField()

    calories_consumed = models.PositiveIntegerField(default=0)
    calories_burned = models.PositiveIntegerField(default=0)

    workouts_completed = models.PositiveIntegerField(default=0)

    weight = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True
    )

    class Meta:
        unique_together = ("user", "date")
        ordering = ["-date"]

    def __str__(self):
        return f"{self.user.username} - {self.date}"