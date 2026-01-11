import type { PacientesListProps, Paciente } from '@/../product/sections/pacientes/types'
import { Search, Plus, User, Calendar, Clock, Edit2, Trash2 } from 'lucide-react'
import { useState } from 'react'

export function PacientesList({
  pacientes,
  onView,
  onCreate,
  onEdit,
  onDelete
}: PacientesListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState<'todos' | 'activos' | 'recientes' | 'hoy'>('todos')

  const filteredPatients = (pacientes || []).filter(paciente => {
    const matchesSearch = paciente.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = activeFilter === 'todos' || (
      (activeFilter === 'activos' && paciente.activo) ||
      (activeFilter === 'recientes' && isRecent(paciente.fechaCreacion)) ||
      (activeFilter === 'hoy' && tieneCitaHoy(paciente))
    )
    return matchesSearch && matchesFilter
  })

  function isRecent(dateString: string): boolean {
    if (!dateString) return false
    const date = new Date(dateString)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    return date >= thirtyDaysAgo
  }

  function tieneCitaHoy(paciente: Paciente): boolean {
    const today = new Date().toDateString()
    return paciente.casosClinicos?.some(caso =>
      caso.estado === 'activo' && caso.sesionesTratamiento?.some(sesion => 
        new Date(sesion.fecha).toDateString() === today
      )
    ) ?? false
  }

  const getFilterClasses = (_filter: string, isActive: boolean) => {
    const baseClasses = 'px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap'
    const activeClasses = 'bg-teal-600 text-white dark:bg-teal-500 shadow-md'
    const inactiveClasses = 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'

    return isActive ? `${baseClasses} ${activeClasses}` : `${baseClasses} ${inactiveClasses}`
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2 font-sans">
        Pacientes
      </h1>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar pacientes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-base"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveFilter('todos')}
            className={getFilterClasses('todos', activeFilter === 'todos')}
          >
            Todos
          </button>
          <button
            onClick={() => setActiveFilter('activos')}
            className={getFilterClasses('activos', activeFilter === 'activos')}
          >
            <span className="hidden sm:inline">Activos</span>
            <span className="sm:hidden">En tratamiento</span>
          </button>
          <button
            onClick={() => setActiveFilter('recientes')}
            className={getFilterClasses('recientes', activeFilter === 'recientes')}
          >
            Recientes
          </button>
          <button
            onClick={() => setActiveFilter('hoy')}
            className={getFilterClasses('hoy', activeFilter === 'hoy')}
          >
            <Calendar size={18} className="shrink-0" />
            <span className="hidden sm:inline">Cita hoy</span>
            <span className="sm:hidden">Hoy</span>
          </button>
        </div>
      </div>

      {filteredPatients.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 mx-auto mb-4 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <Search className="text-slate-400" size={32} />
          </div>
          <h3 className="text-xl font-medium text-slate-600 dark:text-slate-400 mt-4">
            No se encontraron pacientes
          </h3>
          <p className="text-slate-500 dark:text-slate-500 mt-2">
            {activeFilter === 'hoy' ? 'No tienes pacientes con cita programada para hoy' : 'Intenta con otra búsqueda o filtro'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatients.map((paciente) => (
            <div
              key={paciente.id}
              className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all duration-200 group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">
                      {paciente.nombre}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span>{paciente.edad} años</span>
                      <span className="text-slate-400 dark:text-slate-500">•</span>
                      <span>{paciente.ocupacion}</span>
                    </div>
                  </div>
                  {tieneCitaHoy(paciente) && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-teal-50 dark:bg-teal-900/20 rounded-full text-xs font-medium text-teal-700 dark:text-teal-300">
                      <Clock size={12} className="w-3 h-3" />
                      <span>Cita hoy</span>
                    </div>
                  )}
                </div>

                {paciente.casosClinicos && paciente.casosClinicos.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wide mb-2">
                      Casos clínicos
                    </div>
                    <div className="space-y-2">
                      {paciente.casosClinicos.slice(0, 3).map((caso) => (
                        <div key={caso.id} className="flex items-center justify-between py-2 px-3 bg-slate-50 dark:bg-slate-900/30 rounded-lg">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              {caso.titulo}
                            </div>
                            <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                              {formatDate(caso.fechaInicio)}
                            </div>
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              caso.estado === 'activo' ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300' : caso.estado === 'completado' ? 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {caso.estado === 'activo' ? 'En curso' : caso.estado === 'completado' ? 'Completado' : 'Inactivo'}
                          </span>
                        </div>
                      ))}
                        {paciente.casosClinicos.length > 3 && (
                          <div className="text-center pt-2">
                            <button className="text-sm text-teal-600 dark:text-teal-400 font-medium hover:text-teal-700 dark:hover:text-teal-300 transition-colors">
                              +{paciente.casosClinicos.length - 3} casos más
                            </button>
                          </div>
                        )}
                      </div>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => onView?.(paciente.id)}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white rounded-lg transition-all duration-200"
                  >
                    <User size={16} className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onEdit?.(paciente.id)}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg transition-all duration-200"
                  >
                    <Edit2 size={16} className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onDelete?.(paciente.id)}
                    className="flex-1 flex items-center justify-center px-4 py-2 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={16} className="w-4 h-4 text-red-500" />
                  </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      {onCreate && (
        <button
          onClick={onCreate}
          className="fixed bottom-8 right-8 w-16 h-16 bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-110"
        >
          <Plus size={28} className="w-8 h-8" />
        </button>
        )}
    </div>
  )
}

function formatDate(dateString: string): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  if (isNaN(date.getTime())) return dateString
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
}
