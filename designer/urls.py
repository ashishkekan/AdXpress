from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('editor/', views.editor, name='editor'),
    path('gallery/', views.gallery, name='gallery'),
    path('save_design/', views.save_design, name='save_design'),
]
