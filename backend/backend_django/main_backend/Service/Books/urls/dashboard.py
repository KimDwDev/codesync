from ..views import dashboard
from rest_framework.routers import DefaultRouter

app_name = "Dashboard"

router = DefaultRouter()

router.register("get",dashboard.SubjectViewSet,basename="get")

urlpatterns = router.urls
