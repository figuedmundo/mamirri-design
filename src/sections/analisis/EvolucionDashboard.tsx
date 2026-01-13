import { EvolucionDashboard } from './components/EvolucionDashboard'

import dataJson from '@/../product/sections/analisis/data.json'

export default function EvolucionDashboardPreview() {
  const data = dataJson as unknown as {
    evaluaciones: any[]
    evoluciones: any[]
  }

  return (
    <EvolucionDashboard
      evaluaciones={data.evaluaciones}
      evoluciones={data.evoluciones}
      onVerEvaluacion={(id) => console.log('Ver evaluación:', id)}
      onVerEvolucion={(id) => console.log('Ver evolución:', id)}
      onAnalizarHuella={(id) => console.log('Analizar huella:', id)}
      onAnalizarVideo={(id) => console.log('Analizar video:', id)}
      onCrearEvaluacion={() => console.log('Crear nueva evaluación')}
    />
  )
}
