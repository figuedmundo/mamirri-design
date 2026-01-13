# Análisis Specification

## Overview
Herramientas de análisis objetivo para evaluación biomecánica: podoscopia digital (huellas plantares), posturograma digital (postura estática), análisis de video (marcha dinámica), y dashboard de evolución objetiva comparando estado inicial vs. final.

## User Flows
- **Análisis de Huellas**: Cargar huella → Clasificar bóveda (plano/cavo/normal) → Visualizar heatmap de presión → Detectar simetría entre pie izquierdo/derecho
- **Posturograma**: Capturar 4 vistas (anterior, posterior, laterales) → Marcar puntos anatómicos → Detectar desviaciones (escoliosis, hiperlordosis, alineación pelvis)
- **Análisis de Video**: Cargar video → Reproducir en slow-motion → Analizar fases de marcha (talón → despegue → aterrizaje) → Detectar actitud antálgica y ángulos articulares dinámicos → Comparar sesión inicial vs. sesión 15 con overlay/ghosting
- **Evolución**: Comparar test funcionales (Schober, Dedo-Suelo) → Visualizar reducción de dolor (Escala END) → Generar diagnóstico comparativo (Inicial vs. Final)

## UI Requirements
- **Huellas**: Heatmap con gradiente de colores para zonas de presión, superposición de ejes para medir alineación retropié (valgo/varo), comparador lado izquierdo vs. derecho
- **Posturograma**: Marcadores anatómicos arrastrables en 4 vistas, detección automática de desviaciones (escoliosis, hiperlordosis, rectificación lumbar, anteversión/retroversión pelvis)
- **Video**: Reproductor con controles de velocidad (slow-motion), ghosting/overlay para comparación evolutiva, detección de ángulos articulares en tiempo real (genu flexo, inclinación tronco)
- **Dashboard**: Gráficos comparativos de test funcionales, gráficos de evolución de dolor (END en actividad/reposo/palpación), campo de texto dinámico con diagnóstico comparativo (Inicial vs. Final)

## Configuration
- shell: true
