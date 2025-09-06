from rest_framework.viewsets import ViewSet
from rest_framework.response import Response
from ..serializers import dashboard
from rest_framework import status
from Database import models

class SubjectViewSet(ViewSet):
  
  def list(self,request):
    subject_instances = models.Subject.objects.all()
    datas = {
      "subject" : [],
      "chapter" : [],
      "topic" : []
    }

    for subject_instance in subject_instances:
      try :
        subjects =  dashboard.SubjectSerializer(subject_instance)
        datas["subject"].append(subjects.data)
      except:
        return Response({"message":"subject가 존재하지 않습니다."},status.HTTP_404_NOT_FOUND)
      try : 
        chapter_instances = models.Chapter.objects.filter(origin_subject = subject_instance)
        for chapter_instance in chapter_instances:
          chapters = dashboard.ChapterSerializer(chapter_instance)
          datas["chapter"].append(chapters.data)
      except :
        return Response({"message":"chapter가 존재하지 않습니다."},status.HTTP_404_NOT_FOUND)
      try :
        topic_instances = models.Topic.objects.filter(origin_subject=subject_instance)
        for topic_instance in topic_instances:
          topics = dashboard.TopicSerializer(topic_instance)
          datas["topic"].append(topics.data)
      except : 
        return Response({"message":"topic가 존재하지 않습니다."},status.HTTP_404_NOT_FOUND)
    return Response({"message":datas},status.HTTP_200_OK)
