# Pacientes Specification

## Overview
El sistema central de expediente clínico, actuando como una "Bitácora de Atleta Profesional" (o "Tablero de Piloto") para gestionar la historia, evaluaciones y evolución del paciente. Se centra en la "Ficha de Evaluación Cinético Funcional", organizando la historia por Casos/Episodios, utilizando IA de voz para la admisión estructurada, y presentando una línea de tiempo visual del modelo de intervención de 15 sesiones.

## User Flows
- **Admisión y Anamnesis por Voz:** El usuario crea un perfil -> Paso guiado de Anamnesis por Voz (narrando "Motivo de Consulta", "Antecedentes Patológicos") -> La IA estructura los datos en el expediente clínico.
- **Registro de Sesión (Check-in):** El usuario abre un Caso activo -> Clic en el botón flotante (FAB) para añadir nota de "Evolución Diaria" -> Registra escala de dolor (END) e índice funcional (Barthel).
- **Evaluación Comparativa:** El usuario accede a la vista "Posturograma" -> Usa un componente "Split Slider" para comparar visualmente la postura Inicial vs. Actual (planos Frontal/Sagital) y verificar la corrección de desviaciones (ej. hipercifosis).
- **Revisión de Progreso:** El usuario ve el Dashboard de Pacientes -> Escanea "Tarjetas" para ver estadísticas rápidas (Dolor 9/10 -> 5/10) -> Profundiza en la Línea de Tiempo del Caso para ver la progresión a través de las 4 fases de intervención.

## UI Requirements
- **Dashboard de Pacientes:** Cuadrícula de "Tarjetas de Paciente" mostrando miniatura de foto, estado del caso activo, y métricas clave (Nivel de Dolor, tendencia Índice Barthel).
- **Vista Detallada del Caso:** Diseño dividido (Split layout):
    - **Izquierda:** Línea de Tiempo Clínica (Casos > Sesiones/Fases).
    - **Derecha:** Área de contenido para Anamnesis, Examen Funcional (Test de Thomas, Ely, etc.), o notas de Evolución Diaria.
- **Controles de Voz:**
    - **Modo Admisión:** Paso dedicado en el asistente de "Nuevo Caso".
    - **Modo Evolución:** Botón Flotante (FAB) persistente para notas diarias rápidas.
- **Comparación de Posturograma:** Componente "Split Slider" (deslizador dividido) para comparación de imágenes Antes/Después.
- **Visualización de Datos:** Gráficos o indicadores visuales simples para la evolución del dolor (Escala END) e independencia (Barthel/Lawton).

## Configuration
- shell: true
