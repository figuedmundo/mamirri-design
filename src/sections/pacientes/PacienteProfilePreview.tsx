import data from '@/../product/sections/pacientes/data.json'
import { PacienteProfile } from './components/PacienteProfile'
import type { Paciente } from '@/../product/sections/pacientes/types'

export default function PacienteProfilePreview() {
  const paciente = data.pacientes[0] as Paciente

  return (
    <PacienteProfile
      paciente={paciente}
      onEdit={() => console.log('Edit patient:', paciente.id)}
      onVoiceDictation={() => console.log('Start voice dictation')}
      onCaptureHuella={() => console.log('Capture footprint')}
      onCaptureVideo={() => console.log('Capture posture video')}
      onSchedule={() => console.log('Schedule in Google Calendar:', paciente.id)}
    />
  )
}
