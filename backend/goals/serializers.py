from rest_framework import serializers

from .models import Goal, WeightEntry


class GoalSerializer(serializers.ModelSerializer):
    progress_percentage = serializers.SerializerMethodField()

    class Meta:
        model = Goal
        fields = [
            "id",
            "user",
            "goal_type",
            "start_weight",
            "target_weight",
            "target_date",
            "is_completed",
            "progress_percentage",
            "created_at",
        ]
        read_only_fields = ["id", "user", "created_at"]

    def get_progress_percentage(self, obj):
        return obj.progress_percentage


class WeightEntrySerializer(serializers.ModelSerializer):
    class Meta:
        model = WeightEntry
        fields = [
            "id",
            "user",
            "weight",
            "recorded_at",
        ]
        read_only_fields = ["id", "user"]
