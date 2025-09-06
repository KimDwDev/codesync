import os
from dotenv import load_dotenv
from django.views import generic

load_dotenv()

class MainPage(generic.TemplateView):
  template_name = "codetutor/main.html"

  def get_context_data(self, **kwargs):
    context = super().get_context_data(**kwargs)
    context["nickname"] = kwargs.get('nickname')
    context["origin_subject"] = kwargs.get("origin_subject")
    context["chapter_number"] = kwargs.get("chapter_number")
    context["topic_number"] = kwargs.get("topic_number")
    context["NESTJS_URL"] = os.environ.get("NESTJS_URL")
    context["DJANGO_URL"] = os.environ.get("DJANGO_URL")
    context["CURRENT_URL"] = os.environ.get("CURRENT_URL")
    return context
