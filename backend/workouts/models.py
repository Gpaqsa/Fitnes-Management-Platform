from django.db import models
from django.conf import settings


class Exercise(models.Model):
    MUSCLE_GROUPS = [
        ("chest", "Chest"),
        ("back", "Back"),
        ("legs", "Legs"),
        ("shoulders", "Shoulders"),
        ("arms", "Arms"),
        ("core", "Core"),
        ("cardio", "Cardio"),
    ]

    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    muscle_group = models.CharField(
        max_length=20,
        choices=MUSCLE_GROUPS
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name




# Workout model
class Workout(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="workouts"
    )

    title = models.CharField(max_length=100)
    workout_date = models.DateField()

    notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

# ExerciseSession model
class ExerciseSession(models.Model):
    workout = models.ForeignKey(
        Workout,
        on_delete=models.CASCADE,
        related_name="exercise_sessions"
    )

    exercise = models.ForeignKey(
        "Exercise",
        on_delete=models.CASCADE,
        related_name="sessions"
    )

    order = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.workout.title} - {self.exercise.name}"

# ExerciseSet model
class ExerciseSet(models.Model):
    session = models.ForeignKey(
        ExerciseSession,
        on_delete=models.CASCADE,
        related_name="sets"
    )

    set_number = models.PositiveIntegerField()

    reps = models.PositiveIntegerField()

    weight = models.DecimalField(
        max_digits=6,
        decimal_places=2
    )

    completed = models.BooleanField(default=True)

    def __str__(self):
        return (
            f"Set {self.set_number} - "
            f"{self.reps} reps @ {self.weight}kg"
        )