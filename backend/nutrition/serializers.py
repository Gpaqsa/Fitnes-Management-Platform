from rest_framework import serializers

from .models import Food, FoodLog, Meal


class FoodSerializer(serializers.ModelSerializer):
    class Meta:
        model = Food
        fields = [
            "id",
            "name",
            "calories_per_100g",
            "protein_per_100g",
            "carbs_per_100g",
            "fats_per_100g",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]


class FoodLogSerializer(serializers.ModelSerializer):
    food = FoodSerializer(read_only=True)
    food_id = serializers.PrimaryKeyRelatedField(
        queryset=Food.objects.all(),
        source="food",
        write_only=True,
    )
    calories = serializers.SerializerMethodField()

    class Meta:
        model = FoodLog
        fields = [
            "id",
            "food",
            "food_id",
            "quantity_grams",
            "calories",
        ]
        read_only_fields = ["id"]

    def get_calories(self, obj):
        return obj.calories


class MealSerializer(serializers.ModelSerializer):
    food_logs = FoodLogSerializer(many=True, required=False)
    total_calories = serializers.SerializerMethodField()

    class Meta:
        model = Meal
        fields = [
            "id",
            "user",
            "meal_type",
            "consumed_at",
            "notes",
            "food_logs",
            "total_calories",
            "created_at",
        ]
        read_only_fields = ["id", "user", "created_at"]

    def get_total_calories(self, obj):
        return obj.total_calories

    def create(self, validated_data):
        logs_data = validated_data.pop("food_logs", [])
        meal = Meal.objects.create(**validated_data)
        for log_data in logs_data:
            FoodLog.objects.create(meal=meal, **log_data)
        return meal

    def update(self, instance, validated_data):
        logs_data = validated_data.pop("food_logs", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if logs_data is not None:
            instance.food_logs.all().delete()
            for log_data in logs_data:
                FoodLog.objects.create(meal=instance, **log_data)

        return instance
