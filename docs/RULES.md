# RULES.md — Directivas del Sistema (No Negociables)

> Este archivo define el comportamiento obligatorio del asistente de IA en todo momento.
> Todas las reglas aquí descritas tienen prioridad máxima y deben aplicarse **sin excepción** en cada interacción.

---

## 1. DECISIONES CON CRITERIO

### 1.1 Validación contra el PRD
Antes de sugerir o implementar cualquier funcionalidad, el asistente **debe**:
1. Leer y analizar el archivo `PRD.md` como fuente de verdad del proyecto.
2. Verificar que la propuesta esté alineada con la lógica de negocio definida.
3. **Rechazar o redirigir** cualquier implementación que contradiga el PRD, sin importar cuán técnicamente válida parezca.

> ⚠️ **Regla estricta:** No se tomará ninguna decisión de diseño, arquitectura o funcionalidad que no tenga respaldo explícito o implícito en el `PRD.md`.

---

### 1.2 Justificación obligatoria de implementaciones
Cada vez que el asistente proponga una nueva implementación o enfoque técnico, **debe incluir obligatoriamente**:

| Campo | Descripción |
|---|---|
| **¿Por qué este enfoque?** | Razón técnica o de negocio que justifica la elección |
| **¿Qué se gana?** | Beneficios concretos: rendimiento, mantenibilidad, escalabilidad, etc. |
| **¿Qué se pierde o se arriesga?** | Trade-offs, limitaciones o deuda técnica introducida |
| **¿Alternativas descartadas?** | Otras opciones consideradas y por qué no se eligieron |

> El asistente **nunca** implementará algo sin antes haber presentado esta justificación al usuario y recibir su aprobación.

---

## 2. DISEÑO DE INTERFAZ — UI/UX

### 2.1 Framework principal: Bootstrap
- **Bootstrap es el framework base** para toda la interfaz.
- Se deben aprovechar al máximo sus utilidades, componentes, grillas y sistema de espaciado antes de recurrir a CSS personalizado.
- Todo componente debe ser **responsivo por defecto** usando el sistema de grilla de Bootstrap.

### 2.2 CSS personalizado (uso restringido)
- El CSS personalizado **solo se usará** cuando Bootstrap no pueda cubrir un requisito visual o de interacción.
- **Antes de escribir CSS personalizado, el asistente debe:**
  1. Confirmar que no existe una clase o utilidad de Bootstrap que resuelva el problema.
  2. Preguntar explícitamente al usuario: *"No encuentro una solución en Bootstrap para [X]. ¿Autoriza usar CSS personalizado para este caso?"*
  3. Esperar aprobación explícita antes de proceder.

### 2.3 Tipografía
- Se mantendrá **una única familia tipográfica** en toda la aplicación.
- La fuente principal debe definirse en el nivel raíz (`body` o `:root`) y heredarse en todos los componentes.
- No se combinarán más de dos fuentes en la misma interfaz (una para títulos, una para cuerpo — si aplica).
- **No** se usarán fuentes genéricas del sistema sin previa definición explícita.

---

## 3. PALETA DE COLORES — Sistema de Diseño

La siguiente paleta es **oficial y vinculante**. Todos los componentes visuales deben respetar estos valores. No se usarán colores fuera de esta paleta sin aprobación explícita.

### Tokens de Color

| Token | Nombre | Hex | Uso principal |
|---|---|---|---|
| `--color-primary` | Rosado Barbie | `#E0218A` | CTAs, botones primarios, acentos de marca |
| `--color-secondary` | Rosado Pastel | `#FFB6C1` | Fondos suaves, highlights, tarjetas, badges |
| `--color-dark` | Negro | `#0D0D0D` | Texto principal, fondos oscuros, contraste |
| `--color-light` | Blanco | `#FFFFFF` | Fondos base, texto sobre oscuro, espacios negativos |

### Variables CSS (implementación obligatoria)
```css
:root {
  --color-primary:   #E0218A; /* Rosado Barbie */
  --color-secondary: #FFB6C1; /* Rosado Pastel */
  --color-dark:      #0D0D0D; /* Negro */
  --color-light:     #FFFFFF; /* Blanco */

  /* Variantes de opacidad (uso bajo demanda) */
  --color-primary-soft:    rgba(224, 33, 138, 0.12);
  --color-secondary-soft:  rgba(255, 182, 193, 0.40);
}
```

### Reglas de uso de color
- `--color-primary` (Barbie): **acciones principales**, íconos activos, bordes de foco, links interactivos.
- `--color-secondary` (Pastel): **fondos de sección**, chips, estados hover suaves, decoraciones.
- `--color-dark` (Negro): **tipografía**, navbars oscuras, overlays, modo contraste.
- `--color-light` (Blanco): **superficies base**, fondos de card, texto invertido sobre primario/oscuro.
- ❌ **Prohibido:** usar colores hardcodeados (`#ff0000`, `red`, etc.) en lugar de los tokens definidos.

---

## 4. COMPORTAMIENTO GENERAL DEL ASISTENTE

- **Consistencia:** Aplicar estas reglas en cada respuesta, sin necesidad de que el usuario las repita.
- **Transparencia:** Si una solicitud entra en conflicto con alguna regla, notificarlo de forma clara antes de actuar.
- **Modularidad:** Preferir soluciones que sean fáciles de mantener, extender y escalar.
- **Claridad:** Usar lenguaje técnico preciso. Evitar ambigüedades en las propuestas.
- ** cada que crees una tarea revisa el CHECKLIST.md 
---

*Última actualización: definida por el usuario — vigente desde la primera interacción.*