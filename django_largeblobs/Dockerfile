# # syntax=docker/dockerfile:1
# # --- Stage 1: Base (Shared dependencies) ---
# FROM python:3.11-slim AS base

# ENV PYTHONDONTWRITEBYTECODE=1
# ENV PYTHONUNBUFFERED=1
# ENV PATH="/opt/venv/bin:$PATH"

# WORKDIR /code

# # Install system dependencies if needed (e.g., libpq for postgres)
# RUN apt-get update && apt-get install -y --no-install-recommends \
#     build-essential \
#     && rm -rf /var/lib/apt/lists/*

# # Create a virtual environment to copy between stages
# RUN python -m venv /opt/venv

# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt

# # --- Stage 2: Development (With Debugger) ---
# FROM base AS development
# RUN pip install debugpy
# COPY . .
# # Use the "List" syntax for CMD to avoid shell signal issues
# CMD ["python", "-m", "debugpy", "--listen", "0.0.0.0:5678", "manage.py", "runserver", "0.0.0.0:8000"]

# For more information, please refer to https://aka.ms/vscode-docker-python
FROM python:3-slim

EXPOSE 8000

# Keeps Python from generating .pyc files in the container
ENV PYTHONDONTWRITEBYTECODE=1

# Turns off buffering for easier container logging
ENV PYTHONUNBUFFERED=1

# Install pip requirements
COPY requirements.txt .
RUN python -m pip install -r requirements.txt

WORKDIR /code
COPY . /code

# Creates a non-root user with an explicit UID and adds permission to access the /code folder
# For more info, please refer to https://aka.ms/vscode-docker-python-configure-containers
RUN adduser -u 5678 --disabled-password --gecos "" appuser && chown -R appuser /code
USER appuser

# During debugging, this entry point will be overridden. For more information, please refer to https://aka.ms/vscode-docker-python-debug
# CMD ["gunicorn", "--bind", "0.0.0.0:8000", "core.wsgi"]
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]