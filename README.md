# DroneDeal

Generador rápido de presupuestos para pilotos de dron y producciones aéreas. Cotiza trabajos sin regalar tu vuelo ni olvidar gastos ocultos, con exportación instantánea para **WhatsApp** y **PDF**.

## Características principales

- **Rack interactivo de baterías**: calcula tiempo efectivo de vuelo, desgaste por ciclo y horas adicionales en locación.
- **Entrega RAW vs. Edición**: cotiza material en crudo (D-Log / RAW), edición básica tipo Reel o edición comercial profesional, además de fotografía aérea y panorámicas 360°.
- **Desplazamiento y riesgo de zona**: distancia ida y vuelta, casetas/estacionamiento, multiplicadores de complejidad (Abierta, Urbana, Compleja) e interruptores para permisos, spotter y horario especial.
- **Radiografía financiera para el piloto**: visualiza tu costo operativo mínimo, margen neto y tarifa real por hora antes de enviar el precio al cliente.
- **Exportación en 1 toque**: mensaje formateado listo para copiar o abrir en WhatsApp y generación de presupuesto en PDF.
- **Multimoneda y tarifas personalizables**: soporte para `USD`, `EUR`, `MXN`, `COP`, `ARS` y `CLP` con almacenamiento local en el navegador.

## Desarrollo local

```bash
npm install
npm run dev
```

## Verificación y build de producción

```bash
npm run lint
npm run build
```

## Despliegue en GitHub Pages

El proyecto ya incluye `base: './'` en `vite.config.ts` y un workflow automático en `.github/workflows/deploy.yml`.

1. Sube el repositorio a GitHub en la rama `main`.
2. Ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.
3. Cada `push` a `main` compilará y publicará la aplicación automáticamente.

## Licencia

Apache-2.0
