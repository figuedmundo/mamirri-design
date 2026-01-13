import data from '@/../product/sections/pacientes/data.json'
import type { Paciente } from '@/../product/sections/pacientes/types'
import { PacientesList } from './components/PacientesList'
import { CaseDetailLayout } from './components/CaseDetailLayout'
import { useState } from 'react'

export default function PacientesPreview() {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null)

  const selectedPatient = selectedPatientId 
    ? (data.pacientes as unknown as Paciente[]).find(p => p.id === selectedPatientId)
    : null

  if (selectedPatient) {
    const activeCase = selectedPatient.casosClinicos.find(c => c.estado === 'activo') || selectedPatient.casosClinicos[0]
    
    if (activeCase) {
      return (
        <CaseDetailLayout 
          paciente={selectedPatient}
          caso={activeCase}
          onBack={() => setSelectedPatientId(null)}
        />
      )
    }
  }

  return (
    <PacientesList
      pacientes={data.pacientes as unknown as Paciente[]}
      onView={(id) => setSelectedPatientId(id)}
      onCreate={() => console.log('Create patient')}
      onEdit={(id) => console.log('Edit patient', id)}
      onDelete={(id) => console.log('Delete patient', id)}
    />
  )
}
