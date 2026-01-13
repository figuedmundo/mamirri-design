import data from '@/../product/sections/biblioteca-medica/data.json'
import type { ReferenciaBibliografica } from '@/../product/sections/biblioteca-medica/types'
import { BibliotecaDashboard } from './components/BibliotecaDashboard'

export default function BibliotecaMedicaPreview() {
  return (
    <BibliotecaDashboard
      categorias={data.categoriasClinicas}
      protocolos={data.protocolos}
      referencias={data.referenciasBibliograficas as unknown as ReferenciaBibliografica[]}
      diagramas={data.diagramasAnatomicos}
      onSearch={(q) => console.log('Searching:', q)}
      onSelectCategory={(id) => console.log('Category selected:', id)}
      onSelectProtocol={(id) => console.log('Protocol selected:', id)}
      onToggleLanguage={(id) => console.log('Toggle language for ref:', id)}
    />
  )
}
