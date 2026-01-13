import data from '@/../product/sections/analisis/data.json'
import type { Evaluacion } from '@/../product/sections/analisis/types'
import { PosturogramaView } from './components/PosturogramaView'

export default function PosturogramaViewPreview() {
  const evaluacion = data.evaluaciones.find(e => e.id === 'eval-002') as Evaluacion | undefined

  if (!evaluacion) {
    return <div>Evaluación no encontrada</div>
  }

  return (
    <PosturogramaView
      pacienteNombre={evaluacion.pacienteNombre}
      tipoEvaluacion={evaluacion.tipoEvaluacion as 'inicial' | 'final' | 'seguimiento'}
      posturograma={evaluacion.posturograma}
      desviacionesDetectadas={evaluacion.posturograma.desviacionesDetectadas}
      onEditarMarcadores={() => console.log('Editar marcadores')}
      onCompararConAnterior={() => console.log('Comparar con anterior')}
      onExportar={() => console.log('Exportar posturograma')}
      onVolver={() => console.log('Volver al dashboard')}
    />
  )
}
