from django.urls import path,include

app_name = "CodeAction"

urlpatterns = [
  path("codetutor/",include("Service.CodeAction.urls.codetutor",namespace="CodeTutor"))
]
