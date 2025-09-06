from django.contrib import admin
from . import models

for model in [models.Grade,models.Subject,models.Chapter,models.Topic,models.Contents]:
  admin.site.register(model)
