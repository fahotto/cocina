
'use client'
import { useMemo, useState } from 'react'
import recetas from '../data/recetas.json'

export default function Home() {
  const [input,setInput]=useState('')

  const ingredientes = input.toLowerCase()
    .split(',')
    .map(x=>x.trim())
    .filter(Boolean)

  const resultados = useMemo(()=>{
    return recetas.map(r=>{
      const encontrados = r.ingredientes.filter(i=>ingredientes.includes(i.toLowerCase()))
      const faltan = r.ingredientes.filter(i=>!ingredientes.includes(i.toLowerCase()))
      return {
        ...r,
        porcentaje: Math.round((encontrados.length/r.ingredientes.length)*100),
        faltan
      }
    }).sort((a,b)=>b.porcentaje-a.porcentaje)
  },[input])

  return (
    <main style={{maxWidth:'900px',margin:'0 auto',padding:'20px',fontFamily:'Arial'}}>
      <h1>🍳 ¿Qué Cocino Hoy?</h1>
      <p>Ingresá ingredientes separados por coma.</p>

      <input
        value={input}
        onChange={(e)=>setInput(e.target.value)}
        placeholder="huevo, queso, tomate"
        style={{width:'100%',padding:'12px',fontSize:'16px'}}
      />

      <div style={{marginTop:'20px'}}>
        {resultados.map(r=>(
          <div key={r.id} style={{border:'1px solid #ddd',borderRadius:'8px',padding:'12px',marginBottom:'10px'}}>
            <h3>{r.nombre}</h3>
            <p><strong>Categoría:</strong> {r.categoria}</p>
            <p><strong>Tiempo:</strong> {r.tiempo} min</p>
            <p><strong>Coincidencia:</strong> {r.porcentaje}%</p>
            <p><strong>Ingredientes:</strong> {r.ingredientes.join(', ')}</p>
            <p><strong>Faltan:</strong> {r.faltan.length ? r.faltan.join(', ') : 'Nada 🎉'}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
