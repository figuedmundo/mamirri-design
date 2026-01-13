import data from '@/../product/sections/analisis/data.json'
import type { Evaluacion, Huella } from '@/../product/sections/analisis/types'
import { HuellaAnalysis } from './components/HuellaAnalysis'

export default function HuellaAnalysisPreview() {
  const evaluacion = data.evaluaciones.find(e => e.id === 'eval-002') as Evaluacion | undefined

  if (!evaluacion) {
    return <div>Evaluación no encontrada</div>
  }

  return (
    <HuellaAnalysis
      pacienteNombre={evaluacion.pacienteNombre}
      huellas={evaluacion.huellas as Huella[]}
      tipoEvaluacion={evaluacion.tipoEvaluacion as 'inicial' | 'final' | 'seguimiento'}
      onLoadHuella={(lado) => console.log('Cargar huella:', lado)}
      onCompararConAnterior={() => console.log('Comparar con anterior')}
      onExportar={() => console.log('Exportar análisis')}
      onVolver={() => console.log('Volver al dashboard')}
    />
  )
}
