continue @.claude/commands/design-os/design-screen.md 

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