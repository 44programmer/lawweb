from django.urls import path, include
from . import views


urlpatterns = [
    path('', views.base1, name='base'),
    path('associates/',views.associates,name='associate'),
    path('termsandconditions/',views.tc,name='tc'),
    path('faq/',views.faq,name='faq'),
    path('qa/',views.qa,name='qa')
]
