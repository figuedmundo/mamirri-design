# Biblioteca Médica Specification

## Overview
A smart clinical research assistant that acts as a comprehensive catalog of anatomical references, specialized protocols, and global medical evidence. It uses AI-driven natural language search to link complex diagnoses with specific treatments and provides localized summaries of international research, serving as an active consultation tool during patient evaluation.

## User Flows
- **Intelligent Search:** User enters a natural language diagnosis (e.g., "88-year-old patient with hyperkyphosis") -> System suggests relevant articles, protocols (e.g., McKenzie, RPG), and techniques.
- **Category Browsing:** User navigates through structured categories (Osteology, Myology, Elasticity Tests) defined in the clinical index.
- **Protocol Consultation:** User selects a specific technique (e.g., "Sphinx Position") -> System displays a "Ficha Explicativa" with definition, justification, and step-by-step procedure.
- **Evidence Verification:** User reviews a treatment -> System shows bibliographic references and allows toggling between the original source (often English) and an AI-generated Spanish summary.

## UI Requirements
- **Search Header:** Prominent, Google-style natural language search bar.
- **Category Filters:** Quick-access chips or grid for structural navigation (Osteology, Functional Tests, etc.) below the search.
- **Technique Cards (Fichas):** Standardized detail view for tests/techniques containing Definition, Justification, and Procedure.
- **Anatomy Viewer:** Carousel or gallery component for viewing anatomical diagrams (pelvis, deep muscles).
- **Bibliography Panel:** Dedicated area for formal citations (Author, Year, Title, Source).
- **Translation Toggle:** Switch control to view "Original Source (EN)" vs "Translated Summary (ES)".

## Configuration
- shell: true
