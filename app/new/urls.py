
from django.urls import path
from . import views

urlpatterns = [
    path('',views.product),
    path('<int:k>/',views.product_detail),
]