from django.db import models
from django.conf import settings


class Food(models.Model):
    name = models.CharField(max_length=255)

    calories_per_100g = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    protein_per_100g = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    carbs_per_100g = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    fats_per_100g = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


# Meal model
class Meal(models.Model):
    MEAL_TYPES = [
        ("breakfast", "Breakfast"),
        ("lunch", "Lunch"),
        ("dinner", "Dinner"),
        ("snack", "Snack"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="meals"
    )

    meal_type = models.CharField(
        max_length=20,
        choices=MEAL_TYPES
    )

    consumed_at = models.DateTimeField()

    notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def total_calories(self):
        return sum(
            log.calories for log in self.food_logs.all()
        )

    def __str__(self):
        return f"{self.user.username} - {self.meal_type}"

# FoodLog model
class FoodLog(models.Model):
    meal = models.ForeignKey(
        Meal,
        on_delete=models.CASCADE,
        related_name="food_logs"
    )

    food = models.ForeignKey(
        Food,
        on_delete=models.CASCADE,
        related_name="food_logs"
    )

    quantity_grams = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    @property
    def calories(self):
        return (
            self.food.calories_per_100g *
            self.quantity_grams
        ) / 100


    def __str__(self):
        return f"{self.food.name} ({self.quantity_grams}g)"