'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Sidebar from '@/components/sidebar'
import SeccionPerfil from '@/components/seccion-perfil'
import SeccionProductos from '@/components/seccion-productos'
import SeccionMetricas from '@/components/seccion-metricas'

function DashboardContent() {
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab') ?? 'perfil'

  const secciones: Record<string, React.ReactNode> = {
    perfil:    <SeccionPerfil />,
    productos: <SeccionProductos />,
    metricas:  <SeccionMetricas />,
  }

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        {secciones[tab] ?? <SeccionPerfil />}
      </main>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem' }}>Cargando...</div>}>
      <DashboardContent />
    </Suspense>
  )
}