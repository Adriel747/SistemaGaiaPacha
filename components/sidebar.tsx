'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { href: '/emprendedor/dashboard?tab=metricas', label: 'Métricas', icon: '📊' },
    { href: '/emprendedor/dashboard?tab=perfil',   label: 'Mi perfil', icon: '👤' },
    { href: '/emprendedor/dashboard?tab=productos',label: 'Productos', icon: '📦' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">🌿</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 500 }}>Mercado Verde</div>
          <div style={{ fontSize: 11, color: '#999' }}>Bolivia · Gaia Pacha</div>
        </div>
      </div>

      <span className="nav-label">Panel emprendedor</span>

      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`nav-item ${pathname.includes(item.label.toLowerCase()) ? 'active' : ''}`}
          style={{ textDecoration: 'none' }}
        >
          <span>{item.icon}</span>
          {item.label}
        </Link>
      ))}

      <span className="nav-label" style={{ marginTop: 'auto' }}>Cuenta</span>
      <div style={{
        padding: '10px 12px',
        borderRadius: 8,
        border: '1px solid #e8e8e8'
      }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>EcoTejidos Andes</div>
        <div style={{ fontSize: 11, color: '#999', margin: '2px 0 6px' }}>Cochabamba</div>
        <span className="status-badge status-pending">⏳ En revisión</span>
      </div>
    </aside>
  )
}