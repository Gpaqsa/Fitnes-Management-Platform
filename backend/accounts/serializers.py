from django.contrib.auth.models import User
from rest_framework import serializers

from .models import UserProfile


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True)
    age = serializers.IntegerField(min_value=1)
    gender = serializers.CharField(max_length=10)
    height = serializers.FloatField(min_value=0)
    weight = serializers.FloatField(min_value=0)
    goal = serializers.ChoiceField(choices=UserProfile.GOALS)

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("A user with this username already exists.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def validate(self, attrs):
        if attrs["password"] != attrs["password2"]:
            raise serializers.ValidationError(
                {"password": "Password fields didn't match."}
            )
        return attrs

    def create(self, validated_data):
        validated_data.pop("password2")
        profile_data = {
            "age": validated_data.pop("age"),
            "gender": validated_data.pop("gender"),
            "height": validated_data.pop("height"),
            "weight": validated_data.pop("weight"),
            "goal": validated_data.pop("goal"),
        }
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
        )
        UserProfile.objects.create(user=user, **profile_data)
        return user


class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)

    class Meta:
        model = UserProfile
        fields = [
            "id",
            "username",
            "email",
            "age",
            "gender",
            "height",
            "weight",
            "goal",
        ]
        read_only_fields = ["id"]
