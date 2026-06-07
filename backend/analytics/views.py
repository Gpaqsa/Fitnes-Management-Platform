from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .serializers import DashboardSerializer


class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = {
            "calories_consumed_today": 0,
            "calories_burned_today": 0,
            "workouts_completed_today": 0,
            "current_weight": None,
            "weekly_calories_consumed": 0,
            "weekly_calories_burned": 0,
            "weekly_workouts_completed": 0,
            "recent_daily_statistics": [],
        }

        serializer = DashboardSerializer(data)

        return Response(serializer.data)