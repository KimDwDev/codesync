from django.views import generic
from dotenv import load_dotenv
import os

load_dotenv()

class MainPage(generic.TemplateView):
  template_name = "authpage/main.html"
  def get_context_data(self, **kwargs):
    context = super().get_context_data(**kwargs)
    context["nickname"] = kwargs.get("nickname")
    context["CURRENT_URL"] = os.environ.get("CURRENT_URL")
    context["NESTJS_URL"] = os.environ.get("NESTJS_URL")
    context["DJANGO_URL"] = os.environ.get("DJANGO_URL")
    return context
  
class UserPage(generic.TemplateView):
  template_name = "authpage/user.html"

  def get_context_data(self, **kwargs):
    context = super().get_context_data(**kwargs)
    context["nickname"] = kwargs.get("nickname")
    context["NESTJS_URL"] = os.environ.get("NESTJS_URL")
    return context
