# 🧪 Lab: S3 Upload Performance — Proxy vs. Presigned URLs

## 📋 Overview
This lab explores the architectural differences between two methods of uploading large files (e.g., 3GB video files) to an S3-compatible storage (LocalStack) using a Django backend. 

The goal is to demonstrate how **Presigned URLs** solve the "Middleman Bottleneck" by decoupling data transfer from application logic.

---

## 🏗️ Architecture Comparison

### 1. The Proxy Method (Traditional)
The client sends the file to the Django server. Django buffers the file (either in RAM or a temporary disk location) and then streams it to S3.
* **Data Path:** `Client` → `Django` → `S3`
* **Bottleneck:** Django's CPU, RAM, and Network interface are used twice for every byte.



### 2. The Presigned URL Method (Optimized)
Django generates a cryptographically signed URL and returns it to the client. The client then uploads the file directly to S3 using that URL.
* **Data Path:** `Client` → `S3`
* **Benefit:** Django only handles a tiny JSON string (~1KB), leaving its resources free for other users.

---

## 🛠️ Tech Stack
* **Backend:** Django (Python 3.x) with Boto3
* **Storage:** LocalStack (S3 Mock)
* **Infrastructure:** Docker & Docker-Compose
* **Benchmarking:** Autocannon v8.0.0 & Node.js v20.x

---

## 🚀 How to Run the Benchmark

### 1. Start the Environment
```bash
docker-compose up -d
```

### 2. Install Dependencies
```bash
npm install autocannon
```

### 3. Execute the Suite
Run the comprehensive Node.js benchmark script to test all endpoints:
```bash
node benchmark.js
```

## 🔍 Key Findings

1. Memory Pressure: The Proxy method risks Out-of-Memory (OOM) crashes when multiple users upload large files simultaneously.
2. Scalability: Presigned URLs allow the application to scale independently of file sizes. A $10MB$ file and a $10GB$ file cost the Django server the same amount of resources.
3. Network Efficiency: Direct S3 uploads reduce server egress/ingress costs and decrease total upload time for the end-user.
