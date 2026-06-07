from django.shortcuts import render

from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import (
    Exercise,
    Workout,
)
from .serializers import (
    ExerciseSerializer,
    WorkoutSerializer,
)


class ExerciseViewSet(viewsets.ModelViewSet):
    queryset = Exercise.objects.all()
    serializer_class = ExerciseSerializer
    permission_classes = [IsAuthenticated]


class WorkoutViewSet(viewsets.ModelViewSet):
    serializer_class = WorkoutSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Workout.objects.filter(
            user=self.request.user
        ).prefetch_related(
            "exercise_sessions",
            "exercise_sessions__sets",
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)