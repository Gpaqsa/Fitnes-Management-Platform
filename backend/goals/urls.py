from rest_framework.routers import DefaultRouter
from .views import (
    GoalViewSet,
    WeightEntryViewSet,
)

router = DefaultRouter()

router.register(
    r"goals",
    GoalViewSet,
    basename="goal"
)

router.register(
    r"weight-entries",
    WeightEntryViewSet,
    basename="weight-entry"
)

urlpatterns = router.urls