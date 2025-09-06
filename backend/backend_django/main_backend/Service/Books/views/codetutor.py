from rest_framework import viewsets,status
from ..serializers import codetutor
from Database import models
from rest_framework.response import Response

class GetBookInOriginViewSet(viewsets.ViewSet):

  def create(self,request):
    datas = request.data
    origin_subject = datas["origin_subject"]
    try:
      subject_instance = models.Subject.objects.get(origin_subject = origin_subject)
      subject_datas = codetutor.SubjectSerializer(subject_instance)
    except:
      return Response({"message":"url이 잘못되었습니다."},status.HTTP_404_NOT_FOUND)
    
    try:
      chapter_instances = models.Chapter.objects.filter(origin_subject = subject_instance)
      chapter_datas = [ codetutor.ChapterSerializer(chapter_instance).data  for chapter_instance in chapter_instances  ]
    except:
      return Response({"message":"서버에 오류가 발생했습니다."}, status.HTTP_403_FORBIDDEN)
    
    try:
      topic_instances = models.Topic.objects.filter(origin_subject = subject_instance)
      topic_datas = [ codetutor.TopicSerializer(topic_instance).data  for topic_instance in topic_instances ]
    except:
      return Response({ "message":"서버에 오류가 발생했습니다." },status.HTTP_403_FORBIDDEN)
    
    return Response({ "message" : {  "subject": subject_datas.data, "chapter":chapter_datas, "topic" : topic_datas  } },status.HTTP_200_OK)


class GetContents (viewsets.ModelViewSet):

  def create(self,request):
    datas = request.data
    chapter = datas["chapter"]
    try:
      chapter_instance = models.Chapter.objects.get(chapter=chapter)
    except:
      return Response({"message":"서버에 오류가 발생했습니다."},status.HTTP_404_NOT_FOUND)
    
    try:
      contents_instances = models.Contents.objects.filter(chapter=chapter_instance)
      contents_datas = [ codetutor.ContentSerializer(contents_instance).data  for contents_instance in contents_instances  ]
      return Response({"contents":contents_datas},status.HTTP_200_OK)
    except:
      return Response({"message":"서버에 오류가 발생했습니다."},status.HTTP_404_NOT_FOUND)