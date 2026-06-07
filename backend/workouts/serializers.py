from rest_framework import serializers

from .models import Exercise, ExerciseSession, ExerciseSet, Workout


class ExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Exercise
        fields = [
            "id",
            "name",
            "description",
            "muscle_group",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]


class ExerciseSetSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExerciseSet
        fields = [
            "id",
            "set_number",
            "reps",
            "weight",
            "completed",
        ]
        read_only_fields = ["id"]


class ExerciseSessionSerializer(serializers.ModelSerializer):
    sets = ExerciseSetSerializer(many=True, required=False)
    exercise = ExerciseSerializer(read_only=True)
    exercise_id = serializers.PrimaryKeyRelatedField(
        queryset=Exercise.objects.all(),
        source="exercise",
        write_only=True,
    )

    class Meta:
        model = ExerciseSession
        fields = [
            "id",
            "exercise",
            "exercise_id",
            "order",
            "sets",
        ]
        read_only_fields = ["id"]

    def create(self, validated_data):
        sets_data = validated_data.pop("sets", [])
        session = ExerciseSession.objects.create(**validated_data)
        for set_data in sets_data:
            ExerciseSet.objects.create(session=session, **set_data)
        return session

    def update(self, instance, validated_data):
        sets_data = validated_data.pop("sets", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if sets_data is not None:
            instance.sets.all().delete()
            for set_data in sets_data:
                ExerciseSet.objects.create(session=instance, **set_data)

        return instance


class WorkoutSerializer(serializers.ModelSerializer):
    exercise_sessions = ExerciseSessionSerializer(many=True, required=False)

    class Meta:
        model = Workout
        fields = [
            "id",
            "user",
            "title",
            "workout_date",
            "notes",
            "exercise_sessions",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "user", "created_at", "updated_at"]

    def create(self, validated_data):
        sessions_data = validated_data.pop("exercise_sessions", [])
        workout = Workout.objects.create(**validated_data)
        for session_data in sessions_data:
            sets_data = session_data.pop("sets", [])
            session = ExerciseSession.objects.create(workout=workout, **session_data)
            for set_data in sets_data:
                ExerciseSet.objects.create(session=session, **set_data)
        return workout

    def update(self, instance, validated_data):
        sessions_data = validated_data.pop("exercise_sessions", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if sessions_data is not None:
            instance.exercise_sessions.all().delete()
            for session_data in sessions_data:
                sets_data = session_data.pop("sets", [])
                session = ExerciseSession.objects.create(
                    workout=instance,
                    **session_data,
                )
                for set_data in sets_data:
                    ExerciseSet.objects.create(session=session, **set_data)

        return instance
