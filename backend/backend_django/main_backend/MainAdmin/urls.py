from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('admin/', admin.site.urls),
    path("book/",include("Service.Books.urls.master",namespace="Books")),
    path("code/",include("Service.CodeAction.urls.master",namespace="CodeAction")),
    
]
