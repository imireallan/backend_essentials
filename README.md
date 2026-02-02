# 🚀 BACKEND_ESSENTIALS

A central repository documenting performance benchmarks, architectural best practices, and backend optimization experiments.

---

## 🛠️ Optimization Modules

### 1. Database Connection Pooling
This module explores the performance difference between opening a new database connection for every request versus using a persistent connection pool in PostgreSQL.

* **Summary:** Demonstrated that reusing "warm" connections eliminates the high overhead of TCP handshakes and PostgreSQL process forking.
* **Results:** Reduced average latency from **64ms** (unpooled) to **6.07ms** (pooled) and increased throughput from **~770 req/sec** to over **7,600 req/sec**.
* **Deep Dive:** [Read the full Lab Analysis & Benchmarks](./connection_pooling/README.md)

---