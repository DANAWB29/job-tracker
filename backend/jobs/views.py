from django.http import HttpResponse
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from .models import Job
from .serializers import JobSerializer, UserRegistrationSerializer


def home(request):
    return HttpResponse(
        "<h1>Job Tracker API</h1>"
        "<p><a href='/admin/'>Admin</a> | "
        "<a href='/api/jobs/'>API: Jobs</a> | "
        "<a href='/api/token/'>Get token</a></p>"
        "<p>Use POST /api/token/ with username &amp; password to get a JWT, then use the token in the Authorization header for /api/jobs/.</p>",
        content_type="text/html",
    )


class UserRegistrationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {'message': 'User created successfully'},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class JobListCreateView(generics.ListCreateAPIView):
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Job.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class JobDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Job.objects.filter(user=self.request.user)
