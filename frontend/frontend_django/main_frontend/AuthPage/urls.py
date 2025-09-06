from django.urls import path
from . import views

app_name = "AuthPage"

urlpatterns = [
    path("dashboard/<str:nickname>/",views.MainPage.as_view(),name="main"),
    path("update/<str:nickname>/",views.UserPage.as_view(),name="update")
]
