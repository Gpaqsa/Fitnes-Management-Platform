from rest_framework import serializers


class DailyStatisticSerializer(serializers.Serializer):
    date = serializers.DateField()
    calories_consumed = serializers.IntegerField()
    calories_burned = serializers.IntegerField()
    workouts_completed = serializers.IntegerField()


class DashboardSerializer(serializers.Serializer):
    calories_consumed_today = serializers.IntegerField()
    calories_burned_today = serializers.IntegerField()
    workouts_completed_today = serializers.IntegerField()

    current_weight = serializers.DecimalField(
        max_digits=5,
        decimal_places=2,
        allow_null=True,
    )

    weekly_calories_consumed = serializers.IntegerField()
    weekly_calories_burned = serializers.IntegerField()
    weekly_workouts_completed = serializers.IntegerField()

    recent_daily_statistics = DailyStatisticSerializer(
        many=True,
        read_only=True,
    )