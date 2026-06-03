---
version: alpha
name: Vitrina Comercial Design System
description: Sistema visual para directorio web IPEIS con sidebar, grilla responsive y modales de cliente.
colors:
  background: "#F4FBFA"
  surface: "#FFFFFF"
  surfaceSoft: "#EEFAFA"
  text: "#202844"
  muted: "#68738B"
  border: "#D4DCEF"
  accent: "#5DBEC0"
  secondary: "#4B5CA5"
  success: "#20B85A"
typography:
  display:
    fontFamily: "Avenir Next, Trebuchet MS, Verdana, sans-serif"
    fontWeight: 800
    lineHeight: 1.02
  body:
    fontFamily: "Aptos, Trebuchet MS, Verdana, sans-serif"
    fontSize: 16px
    lineHeight: 1.5
rounded:
  md: 15px
  lg: 20px
  xl: 25px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
components:
  sidebar:
    backgroundColor: "#FFFFFF"
    rounded: "{rounded.xl}"
  company-card:
    backgroundColor: "#FFFFFF"
    rounded: "{rounded.xl}"
  modal:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#FFFFFF"
    rounded: "999px"
---

## Overview
Directorio comercial profesional para IPEIS. La interfaz prioriza búsqueda rápida, navegación por categorías, tarjetas con logo rectangular configurable y modales diferenciados para clientes con o sin cartilla.

## Colors
La paleta base usa turquesa `#5DBEC0` como acento operativo y azul `#4B5CA5` para jerarquía, contadores y elementos de navegación activa. Fondos claros con matiz verdoso evitan blanco plano.

## Typography
Usar una familia sans humanista para títulos fuertes y una sans legible para UI. Los títulos son compactos, de alto peso y alineados a la izquierda.

## Layout
Desktop: header sticky, sidebar lateral y grilla auto-fill. Mobile: header apilado, categorías horizontales y modal full-screen cuando el espacio es reducido.

## Elevation & Depth
Sombras suaves azuladas solo para tarjetas, sidebar y modal. Los estados activos se distinguen por fondo turquesa translúcido y borde visible.

## Shapes
Bordes redondeados amplios para contenedores principales y pastillas de radio completo para búsqueda, botones y WhatsApp.

## Components
- Logo rectangular: debe aceptar imagen desde JSON; si no hay imagen, se muestra una placa con iniciales.
- Company card: botón completo, lazy image, categoría, resumen y acción contextual.
- Modal con cartilla: iframe con `srcDoc` o URL local futura, barra inferior de 5 pestañas.
- Modal sin cartilla: lista de datos a la izquierda y área visual/logo a la derecha.

## Do's and Don'ts
Do: mantener datos reales en JSON local, botones accesibles y foco visible. Don't: usar enlaces falsos, imágenes externas de relleno o grillas que se corten en móvil.
