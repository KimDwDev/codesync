from Database import models
from rest_framework import serializers

class SubjectSerializer(serializers.ModelSerializer):
  
  class Meta:
    model = models.Subject
    fields = ["origin_subject", "subject"]

class ChapterSerializer(serializers.ModelSerializer):

  class Meta:
    model = models.Chapter
    fields = ["origin_subject","chapter","chapter_Number"]

class TopicSerializer(serializers.ModelSerializer):

  class Meta:
    model = models.Topic
    fields = ["origin_subject","chapter","topic","topic_Number"]