# Plantillas Specification

## Overview
A "Smart Biomechanical Tailor" that combines AI automation with precise manual control to design custom orthopedic insoles. It integrates directly with patient evaluation data (Posturograma, Functional Tests) to suggest evidenced-based corrections, while providing a 3D CAD-like environment for the specialist to fine-tune the design and ensure holistic biomechanical alignment.

## User Flows
- **Data Import:** User starts a design for a specific Patient/Case -> System automatically imports findings (e.g., "Pie Talo", "Pelvic Retroversion") and generates a base insole model.
- **Hybrid Editing:**
    - **Structural:** User adjusts global parameters (Arch Height, Heel Wedge) via precision sliders.
    - **Relief:** User utilizes a "Brush" tool to paint relief zones (soft spots) on the 3D model corresponding to pain points found during palpation.
- **Biomechanical Validation:** User views the 3D model alongside the patient's kinetic diagnosis (side-by-side) to ensure the insole addresses the global chain (e.g., correcting foot position to aid lumbar rectification).
- **Export/Handoff:** User finalizes the material selection (EVA densities) -> System generates a technical PDF spec sheet for manufacturing.

## UI Requirements
- **Full-Screen Workspace:** Dedicated CAD-like interface that hides main app navigation to maximize focus.
- **3D Viewer:** Central interactive canvas to rotate, zoom, and inspect the insole model.
- **Clinical Side Panel:** Persistent right-hand panel displaying the source "Diagnosis" and "Posturogram Findings" for constant reference.
- **Tool Toolbar:** Floating or docked bar with "Slider" mode (structure) and "Brush" mode (relief/textures).
- **Layer Manager:** Controls for material layers (Base, Middle, Top cover).
- **Material Selector:** Dropdown/Grid to choose specific materials based on cushioning needs (e.g., rigid vs soft EVA).

## Configuration
- shell: false
