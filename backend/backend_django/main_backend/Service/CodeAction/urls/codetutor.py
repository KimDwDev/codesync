from rest_framework.routers import DefaultRouter
from ..views import codetutor
from django.urls import path

app_name = "CodeTutor"


router = DefaultRouter()

urlpatterns = router.urls

urlpatterns += [
  path("codeeditor/",codetutor.execute,name="code")
]
