# Finanzas Personales

Panel personal de servicios y gastos. Es una página estática para GitHub Pages y no tiene relación con los paneles del negocio.

- `index.html`: la app. Tiene las pestañas Pagos fijos, Cochera Pilay, Ingresos e Informe.
- `gastos.json`: la lista de gastos fijos, con detalle, categoría, subcategoría, monto y día de vencimiento.

## Servicios conectados

| Servicio | Fuente | Flujo n8n (personal) |
|---|---|---|
| Cochera Pilay | API de comprobantes de Tango Clientes | `PERSONAL · Finanzas · Cochera Pilay (Tango)` → `GET /webhook/personal-cochera-pilay` |

El token de cada API se guarda en n8n, nunca en este repo. Los flujos sacan los datos personales (DNI, domicilio, email) antes de publicar.

## Datos

Los estados de pago, los montos pagados, las fechas y los ingresos se guardan en el navegador (localStorage). Usá **Exportar** e **Importar** para respaldarlos o pasarlos a otro dispositivo.
