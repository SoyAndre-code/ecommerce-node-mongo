# 🛒 E-commerce Simple

Proyecto integrador desarrollado como práctica de desarrollo web full stack.  
Consiste en una aplicación web que permite la gestión de productos y un carrito de compras, con frontend en HTML/CSS/JavaScript (Bootstrap) y un backend en Node.js, Express y MongoDB.

## 🚀 Funcionalidades principales
- **Listar productos** en tarjetas con nombre, precio, descripción y stock.
- **Agregar productos al carrito** con actualización en tiempo real.
- **Gestionar stock**: al comprar, el stock se descuenta automáticamente.
- **Carrito de compras** con posibilidad de eliminar productos y finalizar la compra.

## 🔧 Backend (Node.js + Express + MongoDB)
- Endpoints para CRUD de productos (`GET`, `POST`, `PATCH`).
- Endpoints para carrito (`GET`, `POST`, `DELETE`, `comprar`).
- Modelos de datos con Mongoose:
  - `Producto`: nombre, precio, descripción, stock, baje (descuento).
  - `Carrito`: productos con id, nombre, precio, cantidad.

## 🎨 Frontend (HTML, CSS, JS + Bootstrap)
- **Página principal** con listado de productos.
- **Carrito** con tabla de productos seleccionados.
- **Navbar** para navegación entre secciones.

## 📈 Mejoras futuras
- Autenticación de usuarios (registro/login).
- Integración con pasarela de pagos (Stripe).
- Despliegue en la nube (Render / Railway / Vercel + MongoDB Atlas).
- Migración a React y Redux para una SPA moderna.

---
💡 Este proyecto forma parte de mi portafolio personal y refleja mi capacidad para desarrollar aplicaciones full stack completas.
