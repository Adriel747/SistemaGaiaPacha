'use client'

import { useState } from 'react'

export default function SeccionPerfil() {
  const [form, setForm] = useState({
    nombre: 'EcoTejidos Andes',
    categoria: 'Textiles',
    ciudad: 'Cochabamba',
    whatsapp: '+591 7XXXXXXX',
    historia: 'Somos una familia de tejedoras del Valle Alto de Cochabamba...',
    video: '',
    arboles: 0,
    plastico: 0,
    agua: 0,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 500 }}>Mi perfil</h1>
          <p style={{ fontSize: 13, color: '#666', marginTop: 2 }}>
            Esta información aparecerá públicamente en el directorio
          </p>
        </div>
        <button className="btn btn-primary">💾 Guardar cambios</button>
      </div>

      <div className="approval-banner">
        ⚠️ <span><strong>Tu perfil está en revisión.</strong> El equipo de Gaia Pacha lo validará antes de publicarlo.</span>
      </div>

      <div className="section-card">
        <div className="section-title">🪪 Información del emprendimiento</div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Nombre</label>
            <input className="form-input" name="nombre" value={form.nombre} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Categoría</label>
            <select className="form-input" name="categoria" value={form.categoria} onChange={handleChange}>
              <option>Textiles</option>
              <option>Alimentos</option>
              <option>Cosméticos</option>
              <option>Gestión de residuos</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Ciudad</label>
            <select className="form-input" name="ciudad" value={form.ciudad} onChange={handleChange}>
              <option>Cochabamba</option>
              <option>La Paz</option>
              <option>Santa Cruz</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">WhatsApp de contacto</label>
            <input className="form-input" name="whatsapp" value={form.whatsapp} onChange={handleChange} />
          </div>
          <div className="form-group full">
            <label className="form-label">¿Quiénes somos realmente?</label>
            <textarea className="form-input" name="historia" value={form.historia} onChange={handleChange} rows={3} />
          </div>
          <div className="form-group full">
            <label className="form-label">Link de video (YouTube)</label>
            <input className="form-input" name="video" value={form.video} onChange={handleChange} placeholder="https://youtube.com/..." />
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-title">🌿 Impacto ambiental medible</div>
        <p style={{ fontSize: 12, color: '#666', marginBottom: 12 }}>
          Estos datos aparecen en tu perfil público y muestran tu impacto real al consumidor.
        </p>
        <div className="impact-grid">
          {[
            { name: 'arboles', label: 'Árboles plantados', icon: '🌳' },
            { name: 'plastico', label: 'Kg de plástico evitados', icon: '♻️' },
            { name: 'agua', label: 'Litros de agua ahorrados', icon: '💧' },
          ].map((campo) => (
            <div key={campo.name} className="impact-item">
              <div style={{ fontSize: 22 }}>{campo.icon}</div>
              <input
                className="form-input"
                type="number"
                name={campo.name}
                value={form[campo.name as keyof typeof form]}
                onChange={handleChange}
                style={{ fontSize: 18, fontWeight: 500, border: 'none', padding: 0, width: 80 }}
              />
              <div style={{ fontSize: 11, color: '#666' }}>{campo.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}