from django.shortcuts import render
from django.views import generic
import os 

class MainPage(generic.TemplateView):
  template_name = "mainpage/main.html"

  def get_context_data(self, **kwargs):
      context = super().get_context_data(**kwargs)
      context["CURRENT_URL"] = os.environ.get("CURRENT_URL")
      context["NESTJS_URL"] = os.environ.get('NESTJS_URL')
      return context


class ContractPage(generic.TemplateView):
  template_name = "mainpage/contract.html"

  def get_context_data(self, **kwargs):
    context = super().get_context_data(**kwargs)
    context["NESTJS_URL"] = os.environ.get('NESTJS_URL')
    context["CURRENT_URL"] = os.environ.get("CURRENT_URL")
    return context

class SignUpPage(generic.TemplateView):
  template_name = "mainpage/signup.html"

  def get_context_data(self, **kwargs): 
    context = super().get_context_data(**kwargs)
    context["contract_name"] = kwargs.get("contract_name")
    context["NESTJS_URL"] = os.environ.get('NESTJS_URL')
    context["CURRENT_URL"] = os.environ.get("CURRENT_URL")
    return context