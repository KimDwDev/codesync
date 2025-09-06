from rest_framework.routers import DefaultRouter
from ..views import codetutor

app_name = "CodeTutor"

router = DefaultRouter()
router.register("get",codetutor.GetBookInOriginViewSet,basename="get")
router.register("contents",codetutor.GetContents,basename="contents")

urlpatterns = router.urls
