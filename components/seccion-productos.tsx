'use client'

import { useState } from 'react'

type Producto = {
  id: number
  nombre: string
  categoria: string
  precio: string
  icon: string
  activo: boolean
}

const productosIniciales: Producto[] = [
  { id: 1, nombre: 'Manta de alpaca natural', categoria: 'Textiles',   precio: 'Bs. 280', icon: '🧣', activo: true  },
  { id: 2, nombre: 'Chaleco tejido andino',   categoria: 'Textiles',   precio: 'Bs. 195', icon: '🧥', activo: true  },
  { id: 3, nombre: 'Bolsa de fibra de totora',categoria: 'Accesorios', precio: 'Bs. 85',  icon: '👜', activo: false },
  { id: 4, nombre: 'Cojín de lana merino',    categoria: 'Hogar',      precio: 'Bs. 150', icon: '🛋️', activo: true  },
]

export default function SeccionProductos() {
  const [productos, setProductos] = useState<Producto[]>(productosIniciales)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '', categoria: 'Textiles', precio: '', descripcion: ''
  })

  const toggleActivo = (id: number) => {
    setProductos(productos.map(p => p.id === id ? { ...p, activo: !p.activo } : p))
  }

  const eliminar = (id: number) => {
    setProductos(productos.filter(p => p.id !== id))
  }

  const guardarProducto = () => {
    if (!nuevoProducto.nombre || !nuevoProducto.precio) return
    const nuevo: Producto = {
      id: Date.now(),
      nombre: nuevoProducto.nombre,
      categoria: nuevoProducto.categoria,
      precio: `Bs. ${nuevoProducto.precio}`,
      icon: '📦',
      activo: true,
    }
    setProductos([...productos, nuevo])
    setNuevoProducto({ nombre: '', categoria: 'Textiles', precio: '', descripcion: '' })
    setMostrarFormulario(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 500 }}>Mis productos</h1>
          <p style={{ fontSize: 13, color: '#666', marginTop: 2 }}>Cada producto activo aparece en tu perfil público</p>
        </div>
        <button className="btn btn-primary" onClick={() => setMostrarFormulario(true)}>
          + Añadir producto
        </button>
      </div>

      <div className="section-card">
        <div className="section-title">📦 Catálogo ({productos.length} productos)</div>
        <div className="products-grid">
          {productos.map((p) => (
            <div key={p.id} className="product-card">
              <div style={{ fontSize: 32, flexShrink: 0 }}>{p.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{p.nombre}</div>
                <div style={{ fontSize: 11, color: '#666' }}>{p.categoria}</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: '#1D9E75', marginTop: 4 }}>{p.precio}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                <button
                  className={`toggle ${p.activo ? '' : 'off'}`}
                  onClick={() => toggleActivo(p.id)}
                  title={p.activo ? 'Desactivar' : 'Activar'}
                />
                <button
                  onClick={() => eliminar(p.id)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: 16 }}
                  title="Eliminar"
                >🗑️</button>
              </div>
            </div>
          ))}

          <div className="add-product-card" onClick={() => setMostrarFormulario(true)}>
            + Añadir producto
          </div>
        </div>
      </div>

      {mostrarFormulario && (
        <div className="section-card" style={{ borderColor: '#1D9E75' }}>
          <div className="section-title">+ Nuevo producto</div>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input className="form-input" value={nuevoProducto.nombre}
                onChange={e => setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })}
                placeholder="Ej: Manta de alpaca" />
            </div>
            <div className="form-group">
              <label className="form-label">Precio (Bs.)</label>
              <input className="form-input" type="number" value={nuevoProducto.precio}
                onChange={e => setNuevoProducto({ ...nuevoProducto, precio: e.target.value })}
                placeholder="Ej: 280" />
            </div>
            <div className="form-group">
              <label className="form-label">Categoría</label>
              <select className="form-input" value={nuevoProducto.categoria}
                onChange={e => setNuevoProducto({ ...nuevoProducto, categoria: e.target.value })}>
                <option>Textiles</option>
                <option>Alimentos</option>
                <option>Accesorios</option>
                <option>Hogar</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Descripción</label>
              <textarea className="form-input" rows={2} value={nuevoProducto.descripcion}
                onChange={e => setNuevoProducto({ ...nuevoProducto, descripcion: e.target.value })}
                placeholder="¿Por qué es sostenible este producto?" />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn btn-primary" onClick={guardarProducto}>✓ Guardar producto</button>
            <button className="btn" onClick={() => setMostrarFormulario(false)}>Cancelar</button>
          </div>
        </div>
      )}
    </div>
  )
}