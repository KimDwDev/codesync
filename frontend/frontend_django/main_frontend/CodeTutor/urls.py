from django.urls import path
from . import views

app_name = "CodeTutor"

urlpatterns = [
    path("<str:nickname>/<str:origin_subject>/<int:chapter_number>/<int:topic_number>/",views.MainPage.as_view(),name="main"),
    
]
