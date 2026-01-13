continue @.claude/commands/design-os/design-screen.md 

Overview
The core medical record system, acting as a "Professional Athlete's Logbook" (or "Pilot's Dashboard") to manage patient history, evaluations, and evolution. It centers on the "Ficha de Evaluación Cinético Funcional," organizing history by Cases/Episodes, utilizing voice AI for structured intake, and featuring a visual longitudinal timeline of the 15-session intervention model.
User Flows
- New Patient/Case Intake: User creates a profile -> Guided Voice Anamnesis step (narrating "Reason for Visit", "Pathology History") -> AI structures data into the clinical record.
- Session Check-in: User opens active Case -> Clicks FAB to add "Daily Evolution" note (voice/text) -> Records pain scale (END) and functional index (Barthel).
- Comparative Assessment: User accesses the "Posturogram" view -> Uses a "Split Slider" to visually compare Initial vs. Current posture (Frontal/Sagittal planes) to verify correction of deviations (e.g., hyperkyphosis).
- Progress Review: User views the Patient Dashboard -> Scans "Cards" to see quick stats (Pain 9/10 -> 5/10) -> Drills into the Case Timeline to see the progression across the 4 intervention phases.
UI Requirements
- Patient Dashboard: Grid of "Patient Cards" showing photo thumbnail, active case status, and key metrics (Pain Level, Barthel Index trend).
- Case Detail View: Split layout:
    - Left: Clinical Timeline (Cases > Sessions).
    - Right: Content area for Anamnesis, Functional Exam, or Daily Evolution notes.
- Voice Input Controls:
    - Intake Mode: Dedicated step in the "New Case" wizard.
    - Evolution Mode: Persistent Floating Action Button (FAB) for quick daily notes.
- Posturogram Comparison: "Split Slider" component for Before/After image comparison.
- Data Visualization: Charts or simple visual indicators for pain evolution (END scale) and independence (Barthel/Lawton).
Display: Inside App Shell

Based on the specification for Pacientes, I can see there are several views needed:
[x] 1. Patient List — Lista de pacientes con búsqueda y filtros (activos, recientes, con cita hoy)
[x] 2. Patient Profile — Vista de perfil del paciente con datos personales, antecedentes clínicos, casos clínicos
[] 3. Evaluation Form — Formularios con posturograma interactivo, sliders de dolor, selectores AVD
4. Treatment Schedule (Cronograma) — Vista de cronograma de sesiones
5. Comparison View — Tablero de comparación antes/después

continue @.claude/commands/design-os/design-screen.md 

Análisis
The specification suggests a few different views for Análisis:
[] 1. Dashboard de Análisis - Vista principal con lista de evaluaciones y accesos directos  (missing picture)
[] 2. Análisis de Huellas - Herramienta de podoscopia digital
3. Posturograma - Herramienta de marcadores anatómicos
4. Análisis de Video - Herramienta de biomecánica con slow-motion
5. Dashboard de Evolución - Comparativa Inicial vs Final

continue @.claude/commands/design-os/screenshot-design.md 



The specification suggests a main view for the Biblioteca Médica that combines search, category browsing, and protocol display.
Since the specification describes a comprehensive interface ("Search Header", "Category Filters", "Technique Cards", "Bibliography Panel"), I recommend creating a single Main Dashboard View that integrates these elements seamlessly.
I'll create BibliotecaDashboard.tsx as the main entry point, breaking it down into sub-components for cleanliness:
- SearchBar.tsx
- CategoryNav.tsx
- ProtocolList.tsx (containing Technique Cards)
- BibliographyPanel.tsx