import data from '@/../product/sections/pacientes/data.json'
import type { Paciente } from '@/../product/sections/pacientes/types'
import { PacientesList } from './components/PacientesList'

export default function PacientesListPreview() {
  return (
    <PacientesList
      pacientes={data.pacientes as unknown as Paciente[]}
      onView={(id) => console.log('View patient:', id)}
      onEdit={(id) => console.log('Edit patient:', id)}
      onDelete={(id) => console.log('Delete patient:', id)}
      onCreate={() => console.log('Create new patient')}
    />
  )
}
