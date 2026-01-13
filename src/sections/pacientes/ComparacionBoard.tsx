import data from '@/../product/sections/pacientes/data.json'
import { ComparacionBoard } from './components/ComparacionBoard'
import type { CasoClinico } from '@/../product/sections/pacientes/types'

export default function ComparacionBoardPreview() {
  const casoClinico = data.pacientes[0].casosClinicos[0]

  return (
    <div className="p-8 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <ComparacionBoard
        casoClinico={casoClinico as unknown as CasoClinico}
        onExport={() => console.log('Exportar informe')}
        onShare={() => console.log('Compartir resultado')}
      />
    </div>
  )
}
