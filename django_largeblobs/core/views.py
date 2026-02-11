import os
import boto3
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

S3_ENDPOINT_URL = os.environ.get("S3_ENDPOINT_URL", "http://localhost:4566")

class ProxyUploadView(APIView):
    """
    BAD PRACTICE: The file passes through Django.
    Django workers are blocked during the upload.
    """

    permission_classes = [AllowAny]
    def post(self, request):
        file_obj = request.FILES['file_name']
        
        s3 = boto3.client(
            's3',
            endpoint_url=S3_ENDPOINT_URL,
        )
        
        # This line blocks the worker and consumes RAM equal to file size
        s3.upload_fileobj(file_obj, 'my-bucket', file_obj.name)
        
        return Response({"status": "Uploaded via Proxy"})


class PresignedUrlView(APIView):
    """
    BEST PRACTICE: Django only generates a temporary 'ticket'.
    The client handles the heavy lifting directly with S3.
    """
    permission_classes = [AllowAny]
    def post(self, request):
        file_name = request.data.get('file_name')
        s3 = boto3.client(
            's3',
            endpoint_url=S3_ENDPOINT_URL,
        )

        name = file_name.name
        
        url = s3.generate_presigned_url(
            'put_object',
            Params={'Bucket': 'my-bucket', 'Key': name},
            ExpiresIn=3600
        )
        return Response({"upload_url": url})