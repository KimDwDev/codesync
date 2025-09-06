from django.urls import path,include

app_name = "Books"

urlpatterns = [
  path("dashboard/",include("Service.Books.urls.dashboard",namespace="Dashboard")),
  path("codetutor/",include("Service.Books.urls.codetutor",namespace="CodeTutor")),
  
]
