from rest_framework.serializers import ModelSerializer
from Database import models

class SubjectSerializer(ModelSerializer):
  
  class Meta:
    model = models.Subject
    fields = ["origin_subject", "subject"]

class ChapterSerializer(ModelSerializer):

  class Meta:
    model = models.Chapter
    fields = ["chapter","chapter_Number"]

class TopicSerializer(ModelSerializer):

  class Meta:
    model = models.Topic
    fields = ["chapter","topic","topic_Number"]

class ContentSerializer(ModelSerializer):

  class Meta:
    model = models.Contents
    fields = ["chapter","topic","Contents_Number","Contents"]

