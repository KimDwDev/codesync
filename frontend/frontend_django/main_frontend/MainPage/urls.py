from django.urls import path,include
from . import views

app_name = "MainPage"

urlpatterns = [
    path("", views.MainPage.as_view(),name="main"),
    path("join/contract/",views.ContractPage.as_view(),name="contract"),
    path("join/<str:contract_name>/",views.SignUpPage.as_view(),name="signup")
]
