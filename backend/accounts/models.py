from django.contrib.auth.models import User
from django.db import models

class UserProfile(models.Model):
    GOALS = [
        ('lose', 'Lose Weight'),
        ('maintain', 'Maintain Weight'),
        ('gain', 'Gain Muscle'),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.PositiveIntegerField()
    gender = models.CharField(max_length=10)
    height = models.FloatField(help_text="Height in cm")
    weight = models.FloatField(help_text="Weight in kg")
    goal = models.CharField(max_length=20, choices=GOALS)

    def __str__(self):
        return self.user.username