# Automated Product Catalog Ingestion Pipeline

This repository contains a real-world automation pipeline designed to ingest supplier product catalogs (spreadsheets and image archives), process media assets, normalize structured data, and generate versioned product manifests ready for CMS publication.

The project was built with a strong focus on **engineering principles**, such as separation of concerns, idempotency, reprocessability, and CMS-agnostic data contracts.

---

## 🧠 Architecture Overview

The solution is divided into two independent pipelines:

### 1. Ingestion & Preparation
- Downloads supplier spreadsheets and image ZIP files
- Converts images to WebP format
- Detects colors and materials from filenames
- Generates a media manifest
- Merges media data with spreadsheet data
- Produces a final, absolute product manifest

### 2. Publication (CMS)
- Consumes the final manifest
- Creates or updates products in WordPress
- Uploads media assets
- Assigns taxonomies and ACF fields

Each pipeline can be executed independently, allowing safe reprocessing, easy debugging, and clean failure recovery.

---

## 📦 Core Concept: The Manifest

The `manifest.json` file is the central **data contract** of the system.

It contains:
- Product metadata
- Descriptions
- Taxonomies
- Media references
- Custom fields (ACF)
- Processing metadata

Because the manifest is CMS-agnostic, it can be reused to publish products to different platforms without reprocessing raw assets.

---

## 🛠️ Technologies Used

- **n8n** – workflow orchestration
- **Node.js** – custom processing scripts
- **Sharp** – image conversion and optimization
- **Shell scripting** – file handling and cleanup
- **WordPress REST API** – content publication
- **Advanced Custom Fields (ACF)** – structured product data

---

## 📁 Repository Structure

```
├─ n8n/
│  └─ catalog_ingestion.json
├─ scripts/
│  └─ process-images.js
├─ examples/
│  ├─ spreadsheet-row.example.json
│  ├─ manifest.media.example.json
│  └─ manifest.final.example.json
├─ README.md
├─ README.pt-BR.md
└─ LICENSE
```

---

## 🔁 Key Design Principles

- Separation of concerns
- Idempotent operations
- Reprocessable workflows
- CMS-agnostic data contracts
- Production-oriented error handling

---

## 🚀 Use Cases

- Corporate gift catalogs
- Promotional product websites
- Multi-supplier product ingestion
- CMS catalog automation

------

## 🧩 Why this project matters

This pipeline reflects real-world constraints:
- Unstructured supplier data
- Inconsistent media naming
- CMS limitations
- The need for reprocessing without data loss

The architecture was designed to handle these challenges in a scalable and maintainable way.

---

## 🛡️ Authorship & License

This project is published as an **open technical case study**.

- The architecture, documentation, and code reflect the author's original implementation.
- Any reuse or redistribution **must retain proper attribution**, as required by the license.
- This repository is intended for educational, demonstrative, and portfolio purposes.

See the `LICENSE` file for full legal terms.

---

## 👤 Author

**Kaic Diniz Teodoro**  
Software Developer — Automation, Integrations & CMS Engineering  
Brazil

---

## 📌 Disclaimer

All examples use anonymized data. No credentials, private URLs, or sensitive client information are included.
