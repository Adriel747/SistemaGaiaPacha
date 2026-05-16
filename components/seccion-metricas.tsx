export default function SeccionMetricas() {
  const semanas = [180, 210, 240, 217]
  const maxVal = Math.max(...semanas)

  const contactos = [
    { iniciales: 'MR', nombre: 'María R.',  canal: 'WhatsApp',   tiempo: 'hace 2h' },
    { iniciales: 'JC', nombre: 'Juan C.',   canal: 'Formulario', tiempo: 'ayer'    },
    { iniciales: 'LP', nombre: 'Lucía P.',  canal: 'WhatsApp',   tiempo: 'hace 3d' },
    { iniciales: 'AS', nombre: 'Ana S.',    canal: 'WhatsApp',   tiempo: 'hace 5d' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <h1 style={{ fontSize: 18, fontWeight: 500 }}>Métricas de visibilidad</h1>
        <p style={{ fontSize: 13, color: '#666', marginTop: 2 }}>Últimos 30 días</p>
      </div>

      <div className="metrics-grid">
        {[
          { label: '👁 Vistas de perfil',     valor: '847', delta: '+23% vs mes anterior' },
          { label: '💬 Contactos recibidos',  valor: '34',  delta: '+8 vs mes anterior'   },
          { label: '📦 Productos activos',    valor: '3',   delta: '1 inactivo'            },
        ].map((m) => (
          <div key={m.label} className="metric-card">
            <div style={{ fontSize: 12, color: '#666' }}>{m.label}</div>
            <div className="metric-value">{m.valor}</div>
            <div className="metric-delta">{m.delta}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="section-card">
          <div className="section-title">📊 Vistas por semana</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
            {semanas.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 10, color: '#666' }}>{v}</span>
                <div style={{
                  width: '100%',
                  height: Math.round((v / maxVal) * 60),
                  background: '#9FE1CB',
                  borderRadius: '3px 3px 0 0',
                  minHeight: 4
                }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            {['S1','S2','S3','S4'].map(s => (
              <span key={s} style={{ fontSize: 10, color: '#999', flex: 1, textAlign: 'center' }}>{s}</span>
            ))}
          </div>
        </div>

        <div className="section-card">
          <div className="section-title">👥 Últimos contactos</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {contactos.map((c) => (
              <div key={c.nombre} className="contact-item">
                <div className="contact-avatar" style={{ background: '#EEEDFE', color: '#534AB7' }}>
                  {c.iniciales}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: '#1a1a1a' }}>{c.nombre}</div>
                  <div style={{ fontSize: 11, color: '#666' }}>{c.canal}</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 11, color: '#999' }}>{c.tiempo}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}