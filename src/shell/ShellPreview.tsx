import { AppShell } from './components/AppShell'

export default function ShellPreview() {
  const navigationItems = [
    { label: 'Pacientes', href: '/pacientes', isActive: true },
    { label: 'Análisis', href: '/analisis', isActive: false },
    { label: 'Biblioteca Médica', href: '/biblioteca', isActive: false },
    { label: 'Plantillas', href: '/plantillas', isActive: false },
    { label: 'Ajustes', href: '/ajustes', isActive: false },
  ]

  const user = {
    name: 'Dra. María Rodríguez',
    avatarUrl: undefined,
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
    >
      <div className="p-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-6">
          Home - Sesiones Hoy
        </h1>

        <div className="space-y-6">
          <section>
            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">
              Sesiones Programadas Hoy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Juan Pérez', time: '09:00', condition: 'Fascitis Plantar' },
                { name: 'Ana García', time: '10:30', condition: 'Pie Plano' },
                { name: 'Carlos López', time: '14:00', condition: 'Dolor Lumbar' },
              ].map((patient) => (
                <div
                  key={patient.name}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-slate-900 dark:text-slate-100">
                      {patient.name}
                    </h3>
                    <span className="text-sm text-teal-600 dark:text-teal-400 font-medium">
                      {patient.time}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {patient.condition}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">
              Pacientes Recientes
            </h2>
            <div className="space-y-2">
              {[
                { name: 'Elena Martinez', lastVisit: 'Ayer', condition: 'Esguince Tobillo' },
                { name: 'Roberto Silva', lastVisit: 'Hace 3 días', condition: 'Postura' },
              ].map((patient) => (
                <div
                  key={patient.name}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 hover:shadow-sm transition-shadow cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-slate-100">
                      {patient.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {patient.condition}
                    </p>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-500">
                    {patient.lastVisit}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <button
            className="fixed bottom-8 right-8 w-16 h-16 bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white rounded-full shadow-lg flex items-center justify-center transition-colors"
            onClick={() => console.log('New Patient')}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </AppShell>
  )
}
