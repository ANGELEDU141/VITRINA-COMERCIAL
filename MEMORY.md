
---
schemaVersion: 1
scope: workspace
updatedAt: "2026-06-03T20:33:54.886Z"
workspaceName: Vitrina Comercial
---

# Project Memory

## Project Overview
Directorio Web Empresarial - Aplicación frontend en React + Vite para visualizar empresas por categorías con modal de detalles e integración WhatsApp.

## Current State
Estructura modular implementada con componentes reutilizables, layout principal y página Home. Datos cargados desde JSON. Artefacto raíz `vitrina.html` creado para previsualización.

## Artifacts
- `src/components/` - CompanyCard, Sidebar, Modal, WhatsAppButton, Layout
- `src/pages/Home.jsx` - Vista principal
- `src/data/companies.json` - Fuente de datos
- `vitrina.html` - Artefacto preview raíz

## Design Direction
Interfaz limpia con sidebar de categorías y grilla responsive. Modal adaptativo para empresas con/sin cartilla. Botón WhatsApp flotante dinámico.

## User Feedback
Preferencia por estructura modular, estilos CSS por componente, y paleta turquesa/azul (#5DBEC0, #4B5CA5).

## Decisions
- Arquitectura por módulos: components, layout, pages
- Estilos CSS modules para aislamiento
- Datos desde archivo JSON local
- WhatsAppButton como componente independiente

## Open Questions
- Implementación de iframe para cartillas
- Optimización lazy loading imágenes
- Despliegue en Vercel

## Next Steps
Verificar funcionalidad completa, ajustar responsive y preparar build de producción.

## Promotion Candidates For DESIGN.md
Paleta de colores (#5DBEC0, #4B5CA5) y tipografía sistema (Avenir Next).

## Recent History
Reestructurado proyecto con arquitectura modular. Creados componentes y artefacto preview funcional.
