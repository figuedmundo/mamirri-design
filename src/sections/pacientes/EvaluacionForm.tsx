import data from '@/../product/sections/pacientes/data.json'
import { EvaluacionForm } from './components/EvaluacionForm'

export default function EvaluacionFormPreview() {
  const paciente = data.pacientes[0]
  const casoClinico = paciente.casosClinicos[0]

  return (
    <EvaluacionForm
      casoClinico={casoClinico as any}
      onSave={(evaluacion) => console.log('Guardar evaluación:', evaluacion)}
      onVoiceDictation={() => console.log('Iniciar dictado por voz')}
      onPosturogramaChange={(posturograma) => console.log('Posturograma actualizado:', posturograma)}
      onPainScaleChange={(escalaDolor) => console.log('Escala de dolor actualizada:', escalaDolor)}
    />
  )
}
