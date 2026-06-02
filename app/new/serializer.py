from rest_framework import serializers
from .models import product as Product

class product_serializer(serializers.ModelSerializer):
    class Meta:
        model=Product
        fields='__all__'