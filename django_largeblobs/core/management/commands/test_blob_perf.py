import os
import time
import requests
from django.core.management.base import BaseCommand

class Command(BaseCommand):
    help = 'Benchmarks Proxy Upload vs Presigned URL Upload'

    def add_arguments(self, parser):
        parser.add_argument('--size', type=int, default=50, help='File size in MB')

    def handle(self, *args, **options):
        size_mb = options['size']
        file_name = "benchmark_blob.tmp"
        proxy_url = "http://localhost:8000/proxy-upload/"
        presigned_api_url = "http://localhost:8000/presigned-url/"

        self.stdout.write(self.style.SUCCESS(f"Creating {size_mb}MB test file..."))
        with open(file_name, "wb") as f:
            f.write(os.urandom(size_mb * 1024 * 1024))

        # --- Test 1: Proxy Upload ---
        self.stdout.write(self.style.WARNING("\nStarting Proxy Upload Test (The 'Bad' Way)..."))
        start_time = time.time()
        try:
            with open(file_name, 'rb') as f:
                r = requests.post(proxy_url, files={'file': f})
            proxy_duration = time.time() - start_time
            self.stdout.write(f"Proxy Upload Finished: {proxy_duration:.2f}s")
        except Exception as e:
            self.stdout.write(self.style.ERROR(f"Proxy Test Failed: {e}"))

        # --- Test 2: Presigned URL Upload ---
        self.stdout.write(self.style.SUCCESS("\nStarting Presigned URL Test (The Optimized Way)..."))
        start_time = time.time()
        try:
            # Step 1: Get the URL from Django
            r = requests.post(presigned_api_url, json={"file_name": file_name})
            upload_url = r.json()['upload_url']
            
            # Step 2: Upload directly to LocalStack
            with open(file_name, 'rb') as f:
                requests.put(upload_url, data=f)
            
            presigned_duration = time.time() - start_time
            self.stdout.write(f"Presigned Upload Finished: {presigned_duration:.2f}s")
        except Exception as e:
            self.stdout.write(self.style.ERROR(f"Presigned Test Failed: {e}"))

        # Clean up
        os.remove(file_name)
        self.stdout.write(self.style.SUCCESS("\nTest complete. Check 'docker stats' for resource usage differences."))