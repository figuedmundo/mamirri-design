# Pacientes Specification

## Overview
Gestión completa de expedientes médicos con admisión, evaluaciones cinético-funcionales, planificación de tratamientos, seguimiento de sesiones y comparativas antes/después. Captura por voz de notas clínicas y multimedia (huellas, videos, fotos posturales).

## User Flows
- Admisión y Anamnesis — Registro inicial de datos personales, antecedentes clínicos y motivo de consulta con dictado por voz
- Evaluación Cinético-Funcional Inicial — Posturograma interactivo, test ortopédicos (Thomas, Ely, Ober, Schober, Ott), evaluación AVD (Barthel, Lawton), sliders de dolor (Escala END)
- Diagnóstico Cinético-Funcional — Generación de enunciado que relacione indicador funcional, aspecto clínico, anatomopatología y consecuencias en AVD
- Planificación del Modelo de Intervención — Definición de objetivos (terapéuticos, profilácticos, educativos) y fases del tratamiento
- Ejecución y Seguimiento — Registro diario de sesiones, técnicas aplicadas y respuesta del paciente (calambres, mejora de flexibilidad)
- Reevaluación y Comparativa — Evaluación final con comparación numérica y visual (antes/después) para medir éxito de la terapia

## UI Requirements
- Lista de pacientes con búsqueda y filtros (activos, recientes, con cita hoy)
- Vista de perfil del paciente con datos personales, antecedentes clínicos, casos clínicos
- Formularios con selectores escalares para AVD (Barthel/Lawton) con opciones predefinidas
- Posturograma interactivo — Diagrama del cuerpo humano donde marcar desviaciones por clic
- Sliders de intensidad de dolor (0-10) para actividad, reposo y palpación
- Vista de cronograma de sesiones con intervenciones específicas por fecha
- Tablero de comparación antes/después en pantalla dividida
- Botón de dictado por voz en toda la sección para captura de notas clínicas
- Captura de multimedia: fotos de huellas plantares, videos de postura/caminata, radiografías
- Botón "Agendar en Google Calendar" en perfil del paciente

## Configuration
- shell: true
