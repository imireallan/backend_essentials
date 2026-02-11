# 🚀 BACKEND_ESSENTIALS

A central repository documenting performance benchmarks, architectural best practices, and backend optimization experiments.

---

## 🛠️ Optimization Modules

### 1. Database Connection Pooling
This module explores the performance difference between opening a new database connection for every request versus using a persistent connection pool in PostgreSQL.

* **Summary:** Demonstrated that reusing "warm" connections eliminates the high overhead of TCP handshakes and PostgreSQL process forking.
* **Results:** Reduced average latency from **64ms** (unpooled) to **6.07ms** (pooled) and increased throughput from **~770 req/sec** to over **7,600 req/sec**.
* **Deep Dive:** [Read the full Lab Analysis & Benchmarks](./connection_pooling/README.md)

### 2. S3 Direct Uploads (Presigned URLs) 
This module explores the architectural shift from proxying large file uploads through a Django application server to using cryptographically signed URLs for direct-to-storage transfers.

* **Summary:** Demonstrated that bypassing the application server for heavy binary data eliminates the "Middleman Bottleneck," preventing OOM (Out-of-Memory) crashes and preserving server bandwidth.

* **Results:** Reduced Django network I/O from 2x file size to near-zero and maintained stable RAM usage regardless of file size (tested up to 3GB), while increasing URL generation throughput to over 2,500 req/sec.

* **Deep Dive:** [Read the full Lab Analysis & Benchmarks](./django_largeblobs/README.md)

---