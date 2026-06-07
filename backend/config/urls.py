
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    
    path('api/accounts/', include('accounts.urls')),
    path('api/workouts/', include('workouts.urls')),
    path('api/nutrition/', include('nutrition.urls')),
    path('api/goals/', include('goals.urls')),
    path('api/analytics/', include('analytics.urls')),
]
