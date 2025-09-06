from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('admin/', admin.site.urls),
    path("", include("MainPage.urls",namespace="MainPage")),
    path("auth/",include("AuthPage.urls",namespace="AuthPage")),
    path("codetutor/",include("CodeTutor.urls",namespace="CodeTutor"))
]
