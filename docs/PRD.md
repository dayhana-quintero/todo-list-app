# Product Requirements Document (PRD)

## 1. Resumen del Producto

**Nombre del producto:** To-Do List App

**Descripción:**
Aplicación web para gestionar tareas diarias (crear, editar, completar y eliminar tareas), con una arquitectura modular simplificada y uso de Bootstrap para acelerar el desarrollo UI.

**Tecnologías:**

* HTML
* CSS
* JavaScript (Vanilla JS)
* Bootstrap (framework CSS)

---

## 2. Objetivos

* Permitir a los usuarios organizar tareas fácilmente.
* Aplicar buenas prácticas de estructura de proyecto.
* Utilizar Bootstrap para diseño rápido y responsive.
* Mantener código modular y escalable.

---

## 3. Público Objetivo

* Estudiantes de programación
* Desarrolladores junior
* Usuarios que necesitan una herramienta simple

---

## 4. Funcionalidades

### 4.1 Crear tarea

* Input + botón (usando componentes Bootstrap)
* Validación de campo vacío

### 4.2 Listar tareas

* Lista dinámica
* Uso de clases Bootstrap (list-group)

### 4.3 Marcar como completada

* Checkbox
* Estilo visual (tachado con clases CSS)

### 4.4 Editar tarea

* Edición inline o modal Bootstrap

### 4.5 Eliminar tarea

* Botón con icono

### 4.6 Persistencia

* Uso de LocalStorage

---

## 5. Estructura del Proyecto

```plaintext
todo-app/
│
├── index.html
│
├── css/
│   ├── styles.css
│   └── variables.css
│
├── js/
│   ├── app.js
│   ├── tasks.js
│   ├── storage.js
│   └── ui.js
│
├── assets/
│
└── README.md
```

---

## 6. Arquitectura

### Separación de responsabilidades

* **app.js** → Inicializa la aplicación
* **tasks.js** → Lógica de tareas
* **storage.js** → Manejo de LocalStorage
* **ui.js** → Manipulación del DOM

---

## 7. Diseño (UI/UX)

Uso de Bootstrap para:

* Grid system
* Botones
* Formularios
* Listas
* Modales

Características:

* Responsive (mobile-first)
* Diseño limpio y moderno

---

## 8. Flujo de Usuario

1. Usuario abre la app
2. Ingresa tarea
3. Hace clic en agregar
4. Visualiza tareas
5. Puede completar, editar o eliminar

---

## 9. Requisitos No Funcionales

* Responsive (Bootstrap)
* Código modular
* Carga rápida

---

## 10. MVP

Incluye:

* Crear tareas
* Listar tareas
* Marcar como completadas
* Eliminar tareas
* Guardado en LocalStorage

---

## 11. Futuras Mejoras

* Filtros (pendientes/completadas)
* Modo oscuro
* Drag & drop
* Backend (API)

---

## 12. Riesgos

* Pérdida de datos (LocalStorage)
* Dependencia de navegador

---

## 13. Cronograma

* Día 1: Estructura + HTML + Bootstrap
* Día 2: CSS + UI
* Día 3: JavaScript modular
* Día 4: Testing

---

## 14. Conclusión

Este proyecto permite aprender arquitectura frontend moderna usando herramientas básicas, preparándote para frameworks más avanzados.
