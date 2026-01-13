import data from '@/../product/sections/plantillas/data.json'
import type { Plantilla, CasoClinico, Material } from '@/../product/sections/plantillas/types'
import { PlantillasEditor } from './components/PlantillasEditor'

export default function PlantillasPreview() {
  return (
    <div className="fixed inset-0 z-50 bg-black">
      <PlantillasEditor
        caso={data.casoActual as unknown as CasoClinico}
        plantilla={data.plantilla as unknown as Plantilla}
        materiales={data.materiales as unknown as Material[]}
        onUpdateParameter={(p, v) => console.log('Param update:', p, v)}
        onUpdateLayer={(i, m) => console.log('Layer update:', i, m)}
        onUpdateReliefZone={(z) => console.log('Relief added:', z)}
        onExport={() => console.log('Exporting PDF...')}
        onExit={() => alert('Exit Editor Triggered')}
      />
    </div>
  )
}
