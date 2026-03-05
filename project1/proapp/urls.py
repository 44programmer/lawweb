from django.urls import path, include
from . import views


urlpatterns = [
    path('', views.home, name='proapp'),
    path('login/', views.login, name='login'),
    path('admin-dashboard/', views.admin_dashboard, name='admin_dashboard'),
    path('imgli/', views.lib, name='imglib'),
    path('imgli/upload/', views.upload_image, name='upload_image'),
    path('imgli/delete/<int:image_id>/', views.delete_image, name='delete_image'),
    path('settings/',views.setting,name='settings')

]
