from rest_framework.routers import DefaultRouter
from .views import (
    FoodViewSet,
    MealViewSet,
)

router = DefaultRouter()

router.register(
    r"foods",
    FoodViewSet,
    basename="food"
)

router.register(
    r"meals",
    MealViewSet,
    basename="meal"
)

urlpatterns = router.urls