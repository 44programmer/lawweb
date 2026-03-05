from django.contrib import admin
from proapp.models import Imagebox

# Register your models here.
@admin.register(Imagebox)
class ImageboxAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "image1", "created_at")
    search_fields = ("user__username",)
