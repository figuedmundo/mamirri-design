import data from '@/../product/sections/analisis/data.json'
import type { Evaluacion, VideoPostura } from '@/../product/sections/analisis/types'
import { VideoAnalysis } from './components/VideoAnalysis'

export default function VideoAnalysisPreview() {
  const evaluacion = data.evaluaciones.find(e => e.id === 'eval-001') as Evaluacion | undefined

  if (!evaluacion) {
    return <div>Evaluación no encontrada</div>
  }

  const evaluacionFinal = data.evaluaciones.find(e => e.id === 'eval-003-final') as Evaluacion | undefined
  const videoSesionInicial: VideoPostura | undefined = evaluacionFinal?.videosPostura?.[0]

  return (
    <VideoAnalysis
      pacienteNombre={evaluacion.pacienteNombre}
      videos={evaluacion.videosPostura}
      videoSesionInicial={videoSesionInicial}
      onExportar={() => console.log('Exportar análisis de video')}
      onVolver={() => console.log('Volver al dashboard')}
    />
  )
}
