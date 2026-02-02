
'use client'
import { useState } from "react";

export default function Page() {
  const prices = { ECU:50, Dashboard:40, Module:60, Clone:80 };
  const [serviceType,setServiceType]=useState("ECU");
  const whatsapp="https://wa.me/34641182997";

  return (
    <div style={{background:'black',color:'white',minHeight:'100vh',padding:'30px'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{display:'flex',gap:'10px',alignItems:'center'}}>
          <div style={{background:'red',borderRadius:'50%',width:40,height:40,display:'flex',alignItems:'center',justifyContent:'center',color:'black',fontWeight:'bold'}}>AGM</div>
          <b>GRUPO AGM ELECTRONICS</b>
        </div>
        <nav>
          <a style={{margin:10}} href="#inicio">Inicio</a>
          <a style={{margin:10}} href="#archivos">Archivos</a>
          <a style={{margin:10}} href="#contacto">Contacto</a>
        </nav>
      </header>

      <section id="inicio" style={{marginTop:40,textAlign:'center'}}>
        <h1>Electrónica de Automoción Profesional</h1>
        <p>ECU · Clonación · Módulos · Tableros</p>
      </section>

      <section id="archivos" style={{marginTop:50}}>
        <h2>Subir archivo</h2>
        <select onChange={e=>setServiceType(e.target.value)}>
          <option>ECU</option>
          <option>Dashboard</option>
          <option>Module</option>
          <option>Clone</option>
        </select>
        <p>Precio: €{prices[serviceType]}</p>
        <br/>
        <a href={whatsapp} target="_blank" style={{background:'red',padding:10,borderRadius:10}}>Enviar WhatsApp</a>
      </section>

      <section id="contacto" style={{marginTop:60}}>
        <h2>Contacto</h2>
        <p>WhatsApp: +34 641 182 997</p>
        <p>Email: agmelectronics6@gmail.com</p>
      </section>
    </div>
  )
}
