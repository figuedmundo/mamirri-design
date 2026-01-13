import data from '@/../product/sections/analisis/data.json'
import { AnalisisDashboard } from './components/AnalisisDashboard'

export default function AnalisisDashboardPreview() {
  return (
    <AnalisisDashboard
      evaluaciones={data.evaluaciones as any}
      onVerEvaluacion={(id: string) => console.log('View evaluación:', id)}
      onAnalizarHuella={(id: string) => console.log('Analizar huella:', id)}
      onAnalizarVideo={(id: string) => console.log('Analizar video:', id)}
      onCrearEvaluacion={() => console.log('Crear nueva evaluación')}
    />
  )
}
