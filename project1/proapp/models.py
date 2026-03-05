from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class Imagebox(models.Model):
  user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="image_boxes", null=True, blank=True)
  image1 = models.ImageField(upload_to="user_images/")
  created_at = models.DateTimeField(default=timezone.now)

  class Meta:
    ordering = ["-created_at"]

  def __str__(self):
    owner = self.user.username if self.user else "no-user"
    return f"{owner} - {self.image1.name}"
