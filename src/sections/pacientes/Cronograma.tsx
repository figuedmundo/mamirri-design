import data from '@/../product/sections/pacientes/data.json'
import { Cronograma } from './components/Cronograma'
import type { SesionDeTratamiento } from '@/../product/sections/pacientes/types'

export default function CronogramaPreview() {
  const sesiones = data.pacientes[0].casosClinicos[0].sesionesTratamiento as unknown as SesionDeTratamiento[]

  return (
    <div className="p-8 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <Cronograma
        sesiones={sesiones}
        onViewSession={(id) => console.log('Ver sesión:', id)}
        onAddSession={() => console.log('Agregar nueva sesión')}
        onEditSession={(id) => console.log('Editar sesión:', id)}
      />
    </div>
  )
}
