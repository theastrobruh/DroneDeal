<div align="center">

<!-- Animated SVG logo — aerial drone & telemetry core -->
<a href="https://theastrobruh.github.io/DroneDeal/">
  <img src="public/assets/readme/dronedeal-logo.svg" alt="DroneDeal — Aerial Quote & Telemetry Studio" width="460"/>
</a>

<br/>

> **Generador rápido de presupuestos para pilotos de dron y producciones aéreas. Cotiza trabajos sin regalar tu vuelo ni olvidar gastos ocultos, con exportación instantánea para WhatsApp y PDF. Cero instalaciones, 100% local en tu navegador.**

[![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](https://github.com/theastrobruh/DroneDeal/actions)
[![GitHub Pages](https://img.shields.io/badge/Live%20on-GitHub%20Pages-222?logo=github&logoColor=white)](https://theastrobruh.github.io/DroneDeal/)
[![React 19](https://img.shields.io/badge/React%2019-v19.0.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-v8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Apache--2.0-blue)](LICENSE)
[![Ko-fi](https://img.shields.io/badge/Support-Ko--fi-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/theastrobruh)

<br/>

[**🚁 Open DroneDeal**](https://theastrobruh.github.io/DroneDeal/) · [**🎨 Astro.Studio**](https://theastrobruh.github.io/Astro.Studio/) · [**🚀 the.astro.os**](https://theastrobruh.github.io/the.astro.os/) · [**🎴 CardGram**](https://theastrobruh.github.io/CardGram/) · [**🖨️ Inkra**](https://theastrobruh.github.io/Inkra/) · [**☕ Support the Project**](https://ko-fi.com/theastrobruh)

</div>

---

## ✨ Un Ecosistema: theAstroBruh Universe

**DroneDeal** forma parte del ecosistema creativo desarrollado por **[theAstroBruh](https://github.com/theastrobruh)**, compartiendo la misma filosofía de ingeniería web: herramientas rápidas, privadas y ejecutadas directamente en el navegador sin dependencias pesadas ni servidores externos.

```
                          ┌───────────────────────────┐
                          │   theAstroBruh Universe   │
                          └─────────────┬─────────────┘
                                        │
        ┌───────────────────────────────┼───────────────────────────────┐
        ▼                               ▼                               ▼
  the.astro.os                    Astro.Studio                      DroneDeal
  Web Desktop OS              Photo & Color Studio            Aerial Quote Studio
```

---

## 🛠️ Características principales

| | Módulo | Detalles |
|---|---|---|
| 🔋 | **Rack Interactivo de Baterías** | Calcula tiempo efectivo de vuelo, desgaste por ciclo y horas adicionales en locación. |
| 🎬 | **Entrega RAW vs. Edición** | Cotiza material en crudo (`D-Log` / `RAW`), edición básica tipo Reel o edición comercial profesional, además de fotografía aérea y panorámicas `360°`. |
| 📍 | **Desplazamiento y Riesgo de Zona** | Distancia ida y vuelta, casetas/estacionamiento, multiplicadores de complejidad (`Abierta`, `Urbana`, `Compleja`) e interruptores para permisos, spotter y horario especial. |
| 📊 | **Radiografía Financiera** | Visualiza tu costo operativo mínimo, margen neto y tarifa real por hora antes de enviar el precio al cliente. |
| 📲 | **Exportación en 1 Toque** | Mensaje formateado listo para copiar o abrir en **WhatsApp** y generación instantánea de presupuesto en **PDF** con `jsPDF`. |
| 💱 | **Multimoneda & Tarifas Propias** | Soporte para `USD`, `EUR`, `MXN`, `COP`, `ARS` y `CLP` con almacenamiento local en el navegador. |

---

## 💻 Desarrollo local

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (http://localhost:3000)
npm run dev

# Verificar tipos y compilar para producción
npm run lint
npm run build
```

---

## 🚀 Despliegue en GitHub Pages

Este repositorio incluye el flujo de trabajo [deploy.yml](.github/workflows/deploy.yml) y la configuración de rutas relativas (`base: './'`) en [vite.config.ts](vite.config.ts):

1. Sube el proyecto a GitHub en la rama `main`.
2. Ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.
3. Cada `push` a `main` (o ejecución manual con `workflow_dispatch`) verificará tipos, compilará el bundle de producción y lo publicará automáticamente.

---

## 📄 Licencia

Distribuido bajo la licencia [Apache-2.0](LICENSE).
