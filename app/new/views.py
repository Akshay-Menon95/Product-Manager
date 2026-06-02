from rest_framework import status
from rest_framework.decorators import api_view
from .models import product as Product
from .serializer import product_serializer
from rest_framework.response import Response
@api_view(['GET', 'POST'])
def product(request):
    if request.method == 'GET':
        a=Product.objects.all()
        b= product_serializer(a,many=True)
        return Response(b.data)

    b=product_serializer(data=request.data)
    if b.is_valid():
        b.save()
        return Response(b.data, status=status.HTTP_201_CREATED)
    return Response(b.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def product_detail(request, k):
    try:
        a=Product.objects.get(id=k)
    except Product.DoesNotExist:
        return Response({'detail': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        b= product_serializer(a)
        return Response(b.data)

    if request.method == 'PUT':
        b=product_serializer(a, data=request.data)
        if b.is_valid():
            b.save()
            return Response(b.data)
        return Response(b.errors, status=status.HTTP_400_BAD_REQUEST)

    a.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
