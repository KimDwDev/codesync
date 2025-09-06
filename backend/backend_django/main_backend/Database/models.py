from django.db import models

# 교재 내용과 관련된 모델들 
class Grade(models.Model):
    grade = models.CharField(max_length=100,primary_key=True)
    class_number = models.IntegerField(default=0)
    created_at = models.DateField(auto_now_add=True,null=True)
    updateAt = models.DateField(auto_now=True,null=True)

    class Meta:
        ordering = ['class_number','created_at']

    def __str__(self):
        return self.grade


class Subject(models.Model):
    grade = models.ForeignKey(Grade,models.CASCADE)
    subject = models.CharField(max_length=100,unique=True,null=False)
    origin_subject = models.CharField(max_length=50,primary_key=True) 
    class_number = models.IntegerField(default=0)
    created_at = models.DateField(auto_now_add=True,null=True)
    updateAt = models.DateField(auto_now=True,null=True)
    
    class Meta:
        ordering =["class_number","created_at"]

    def save(self, *args, **kwargs):
        self.origin_subject = "".join(self.subject.split(" "))
        super(Subject, self).save(*args, **kwargs)

    def __str__(self):
        return self.origin_subject


class Chapter(models.Model):
    origin_subject = models.ForeignKey(Subject,models.CASCADE)
    chapter_Number = models.IntegerField(null=False)
    chapter = models.CharField(max_length=100,primary_key=True)
    class_number = models.IntegerField(default=0)
    created_at = models.DateField(auto_now_add=True,null=True)
    updateAt = models.DateField(auto_now=True,null=True)

    class Meta:
        ordering = ['class_number','created_at']

    def __str__(self):
        return self.chapter
    
class Topic(models.Model):
    origin_subject = models.ForeignKey(Subject,models.CASCADE)
    chapter = models.ForeignKey(Chapter,models.CASCADE)
    topic_Number = models.IntegerField(null=False)
    topic = models.CharField(max_length=300,primary_key=True)
    class_number = models.IntegerField(default=0)
    created_at = models.DateField(auto_now_add=True,null=True)
    updateAt = models.DateField(auto_now=True,null=True)

    class Meta: 
        ordering = ["class_number",'created_at']

    def __str__(self):
        return self.topic

class Contents(models.Model):
    origin_subject = models.ForeignKey(Subject,models.CASCADE)
    chapter = models.ForeignKey(Chapter,models.CASCADE)
    topic=models.ForeignKey(Topic,models.CASCADE)
    Contents_Number = models.IntegerField(null=False)
    Contents = models.TextField(null=False)
    class_number = models.IntegerField(default=0)
    created_at = models.DateField(auto_now_add=True,null=True)
    updateAt = models.DateField(auto_now=True,null=True)

    class Meta:
        ordering = ["class_number",'created_at']

    def __str__(self):
        return str(self.topic)