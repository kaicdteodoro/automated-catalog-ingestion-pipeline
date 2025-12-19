# Pipeline Automatizada de Ingestão de Catálogo de Produtos

Este repositório contém uma pipeline real de automação desenvolvida para ingestão de catálogos de produtos de fornecedores (planilhas e arquivos de imagem), com processamento de mídia, normalização de dados e geração de manifests versionados prontos para publicação em CMS.

O projeto foi construído com foco em **princípios de engenharia**, como separação de responsabilidades, idempotência, reprocessamento seguro e contratos de dados desacoplados de CMS.

---

## 🧠 Visão Geral da Arquitetura

A solução é dividida em duas pipelines independentes:

### 1. Ingestão e Preparação
- Download de planilhas e ZIPs de imagens
- Conversão de imagens para WebP
- Detecção automática de cores e materiais
- Geração de manifest de mídia
- Merge com dados da planilha
- Geração do manifest final absoluto

### 2. Publicação (CMS)
- Consumo do manifest final
- Criação ou atualização de produtos no WordPress
- Upload de imagens
- Associação de taxonomias e campos ACF

Essa separação permite reprocessamento seguro, fácil depuração e isolamento de falhas.

---

## 📦 Conceito Central: Manifest

O arquivo `manifest.json` é o **contrato central de dados** do sistema.

Ele contém:
- Dados do produto
- Descrições
- Categorias
- Mídias
- Campos personalizados
- Metadados de processamento

Por ser independente de CMS, o manifest pode ser reutilizado para publicação em outros sistemas sem reprocessar os dados brutos.

---

## 🛠️ Tecnologias Utilizadas

- **n8n** – orquestração de fluxos
- **Node.js** – scripts customizados
- **Sharp** – processamento de imagens
- **Shell Script** – manipulação e limpeza de arquivos
- **WordPress REST API**
- **Advanced Custom Fields (ACF)**

---

## 📁 Estrutura do Repositório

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

## 🔁 Princípios de Projeto

- Separação de responsabilidades
- Operações idempotentes
- Pipelines reprocessáveis
- Contrato de dados desacoplado
- Foco em ambiente de produção

---

## 🛡️ Autoria & Licença

Este projeto é publicado como um **estudo técnico aberto**.

- A arquitetura, documentação e código refletem uma implementação autoral.
- Qualquer reutilização ou redistribuição **deve manter a atribuição de autoria**, conforme definido na licença.
- O repositório tem finalidade educacional, demonstrativa e de portfólio.

Consulte o arquivo `LICENSE` para os termos legais completos.

---

## 👤 Autor

**Kaic Diniz Teodoro**  
Desenvolvedor de Software — Automação, Integrações & Engenharia CMS  
Brasil

---

## 📌 Observação

Todos os dados apresentados são exemplos anonimizados. Nenhuma credencial, URL privada ou informação sensível de cliente está presente.
