# Application Shell Specification

## Overview
Shell de navegación horizontal optimizado para tablet que maximiza el área de contenido visual (fotos, videos, comparativas antes/después). Diseñado para consultas activas donde la velocidad es crítica.

## Navigation Structure
- Pacientes → Sección 1 (Gestión de expedientes médicos)
- Análisis → Sección 2 (Análisis visual de huellas y videos)
- Biblioteca Médica → Sección 3 (Búsqueda inteligente en literatura médica)
- Plantillas → Sección 4 (Diseño de plantillas ortopédicas)
- Ajustes → Configuración (idioma español/inglés, preferencias de IA, ajustes de voz)

## User Menu
Ubicación: Arriba a la derecha, después de la navegación
Contenido: Avatar, nombre del usuario, opción de logout

## Layout Pattern
Top Navigation (horizontal) con navegación fija arriba y contenido principal abajo. Maximiza el ancho horizontal para fotos comparativas y videos.

## Responsive Behavior
- **Tablet/Desktop (horizontal):** Navegación horizontal completa con texto e iconos
- **Tablet (vertical/portrait):** Navegación horizontal compacta (texto legible, sin iconos grandes)
- **Móvil:** Menú hamburguesa con swipe; overlay con lista completa de secciones

## Home
Vista principal al cargar la app:
- "Sesiones hoy" — Pacientes con cita programada (resaltados al inicio)
- "Pacientes recientes" — Pacientes vistos en la última semana
- Botón "+ Nuevo Paciente" — Flotante, esquina inferior derecha, siempre visible

## Design Notes
- Integración con Google Calendar: No hay sección de calendario; agenda se gestiona vía Google Calendar app
- Cada perfil de paciente incluye botón "Agendar en Google Calendar" con datos pre-rellenados
- Diseño optimizado para manos libres: botones grandes, elementos touch-friendly
- Dark mode support con variantes `dark:` para todos los colores
