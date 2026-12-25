# Diagnóstico Crítico y Plan de Mejora — Página Principal (Home)
**Proyecto:** KimTech — Desarrollo Web a Medida  
**Archivo analizado:** `src/app/page.tsx`  
**Perspectiva:** Cliente corporativo, dueño de PyME o fundador de startup visitando el sitio por primera vez.

---

## 1. Diagnóstico Objetivo: ¿Cuáles son las problemáticas actuales?

Al evaluar la página poniéndonos en la mente de un tomador de decisiones que busca invertir dinero en software, surgen cuatro puntos críticos de fricción:

### Problema 1: La página se siente incompleta ("Efecto Maqueta")
* **Diagnóstico:** La página no está saturada; al contrario, termina de forma abrupta tras dos scrolls (Hero → Carrusel → Cómo trabajamos → Footer).
* **Impacto en el cliente:** 
  * Un cliente busca responder 3 preguntas en menos de 15 segundos:
    1. *¿Qué hacen?* (Desarrollo web a medida).
    2. *¿Cómo trabajan?* (Sin intermediarios, demos claras, arquitectura limpia).
    3. *¿Qué han hecho realmente?* (**Aquí se rompe la confianza**).
  * En el Home **no hay ningún proyecto visible, ni capturas de pantalla de sistemas reales, ni testimonios**. Obligar al usuario a ir al menú de navegación para buscar evidencia técnica aumenta la tasa de rebote (*bounce rate*).

### Problema 2: Contraste y legibilidad del color Burdeo (`#5C0A28`)
* **Diagnóstico:** El burdeo es un tono elegante pero de **muy baja luminancia**. Sobre un fondo negro/grafito (`#0D0D0D`) pierde visibilidad.
* **Impacto visual:**
  * En el Hero, la frase secundaria:
    ```html
    PARA TU EMPRESA (Texto hueco / stroke de 2px burdeo con fondo transparente)
    ```
    Sobre la imagen de fondo, este texto hueco resulta difícil de descifrar rápidamente. Los usuarios escanean en 2 a 3 segundos; si un texto cuesta leerse, el cerebro lo ignora.
  * Los botones principales no tienen un color de acento con suficiente "luz" que invite de inmediato a hacer clic (falta un punto focal claro).

### Problema 3: Desajuste estructural en el Hero (`marginLeft: 140px`)
* **Diagnóstico:** En `src/app/page.tsx` (línea 59) existe un margen izquierdo fijo:
  ```tsx
  marginLeft: 140
  ```
* **Impacto:** En monitores de laptop (13" a 15") o ventanas divididas, este valor empuja el contenido hacia el centro-derecha de forma asimétrica, generando una sensación de desalineación respecto a la barra de navegación y las secciones inferiores.

### Problema 4: Falta de un embudo o bloque de cierre (Call To Action)
* **Diagnóstico:** Tras la sección de *Cómo trabajamos*, la página cae directamente al Footer gris con enlaces a GitHub, LinkedIn y términos legales.
* **Impacto:** Se pierde el momento de mayor interés del cliente. Cuando el usuario termina de convencerse con los 4 pilares de trabajo, no encuentra un botón claro ni una invitación directa para cotizar o iniciar una conversación.

---

## 2. Plan de Acción: ¿Cómo lo arreglamos?

Proponemos una estructura fluida de 5 bloques para convertir el Home en una herramienta de captación y cierre de clientes:

### Paso 1: Optimización del Hero (Legibilidad e Impacto)
1. **Texto 100% legible:** Eliminar el trazo hueco (*stroke*) en *"PARA TU EMPRESA"*. Reemplazarlo por texto sólido blanco con una palabra clave en burdeo luminoso (ej. `#8B1538` o `#a81a48`), o usando un sutil gradiente.
2. **Corrección de márgenes:** Quitar el `marginLeft: 140px` fijo y usar un contenedor elástico alineado a la retícula global (`max-width: 1200px; margin: 0 auto;`).
3. **Botón primario con peso visual:** Darle al botón *"Conversemos sobre tu proyecto"* un acento burdeo vibrante con tipografía blanca, destacándolo claramente del botón secundario (*ghost*).

### Paso 2: Mantener el Carrusel y la Sección "Cómo Trabajamos"
* El carrusel de capacidades técnicas valida modernidad de stack.
* La sección actual en formato *Split Layout* (título a la izquierda + cuadrícula de 4 pilares a la derecha) funciona excelente porque ataca las dudas más grandes del cliente (sin intermediarios, avances quincenales, código a medida).

### Paso 3: Incorporar sección "Proyectos Seleccionados" en el Home
* **Sin usar tarjetas saturadas ni cajas flotantes.**
* Presentar 2 o 3 casos reales (ej. *Copa Cevi* y sistemas de gestión) en formato editorial continuo:
  * Lado izquierdo: Captura real del sistema (pantalla nítida, dashboard, interfaz).
  * Lado derecho: Problema que resolvió, métricas clave (ej. *tiempo real, multi-usuario, roles*) y enlace para ver el caso o demo.
* Enlace inferior: `Explorar todos los proyectos →`.

### Paso 4: Resumen de Servicios Esenciales
* Una fila minimalista que aclare las 3 soluciones principales:
  1. **Aplicaciones Web & SaaS:** Paneles de administración, automatizaciones y portales de clientes.
  2. **E-commerce & Plataformas Transaccionales:** Pasarelas de pago (Webpay, Stripe) y catálogos de alta velocidad.
  3. **APIs, Backends & Bases de Datos:** Arquitectura robusta en Supabase/PostgreSQL/Laravel.

### Paso 5: Bloque de Cierre y Conversión (Banner Final)
* Antes del footer, una franja limpia que invite a la acción:
  * **Titular:** *"¿Tienes una idea o un proceso que necesitas automatizar?"*
  * **Bajada:** *"Revisemos la viabilidad técnica de tu proyecto y definamos una estimación clara sin compromiso."*
  * **Canales directos:** Botón destacado a **WhatsApp** y botón a **Formulario de contacto**.

---

## 3. Esquema Visual del Home Optimizado

```
┌────────────────────────────────────────────────────────┐
│  NAVBAR (KimTech · Proyectos · Servicios · Contacto)   │
├────────────────────────────────────────────────────────┤
│  HERO: Propuesta de valor sólida + botones de acción   │
│  (Legible, sin textos huecos difíciles de leer)        │
├────────────────────────────────────────────────────────┤
│  MARQUEE: Stack técnico y capacidades en movimiento    │
├────────────────────────────────────────────────────────┤
│  SPLIT LAYOUT: Cómo trabajamos                         │
│  [Izquierda: Título y visión] [Derecha: 4 Pilares]     │
├────────────────────────────────────────────────────────┤
│  PROYECTOS DESTACADOS (Evidencia visual tangible)      │
│  [Captura de sistema real] [Problema y solución]       │
├────────────────────────────────────────────────────────┤
│  SERVICIOS ESENCIALES (Resumen directo de soluciones)  │
├────────────────────────────────────────────────────────┤
│  BANNER DE CIERRE / CTA (WhatsApp y Contacto directo)  │
├────────────────────────────────────────────────────────┤
│  FOOTER                                                │
└────────────────────────────────────────────────────────┘
```

---

## 4. Conclusión
El sitio cuenta con una identidad seria, tipografía limpia y un mensaje honesto. Implementando este flujo se soluciona la falta de evidencia visual y se guía al visitante directamente hacia la cotización de su proyecto.

