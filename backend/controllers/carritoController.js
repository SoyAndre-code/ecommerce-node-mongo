const Carrito = require('../models/Carrito');
const Producto = require('../models/Producto');

exports.obtenerCarritos = (req, res) => {
    Carrito.find()
        .populate("Productos.productoId")
        .then((result) => {
            return res.status(200).json({
                carritos: result
            });
        })
        .catch((err) => {
            res.status(500).json({
                error: "Error al obtener los carritos",
                details: err.message,
            });
        });
};

exports.comprarCarrito = async (req, res) => {
    const { id } = req.params;

    try {
        const foundCarrito = await Carrito.findById(id).populate('Productos.productoId');

        if (!foundCarrito) {
            return res.status(404).json({
                error: "Carrito no encontrado",
            });
        }

        if (foundCarrito.estado !== "pendiente") {
            return res.status(400).json({
                error: "El carrito ya ha sido procesado o no está en estado pendiente.",
            });
        }

        const stockUpdatePromises = [];
        const productsToUpdate = [];

        for (const item of foundCarrito.Productos) {
            const productoEnCarrito = item.productoId;
            const cantidadComprada = item.cantidad;

            if (!productoEnCarrito) {
                return res.status(404).json({
                    error: `Producto con ID ${item.productoId} no encontrado o eliminado.`,
                });
            }

            if (productoEnCarrito.stock < cantidadComprada) {
                return res.status(400).json({
                    error: `Stock insuficiente para el producto: ${productoEnCarrito.nombre}. Stock disponible: ${productoEnCarrito.stock}, solicitado: ${cantidadComprada}.`,
                });
            }

            productsToUpdate.push({
                productId: productoEnCarrito._id,
                cantidad: cantidadComprada
            });
        }

        for (const item of productsToUpdate) {
            stockUpdatePromises.push(
                Producto.findByIdAndUpdate(
                    item.productId,
                    { $inc: { stock: -item.cantidad } },
                    { new: true }
                )
            );
        }
        await Promise.all(stockUpdatePromises);

        foundCarrito.estado = "comprado";
        const carritoActualizado = await foundCarrito.save();

        return res.status(200).json({
            message: "Compra realizada con éxito y stock actualizado.",
            carrito: carritoActualizado,
        });

    } catch (err) {
        console.error('Error al procesar la compra:', err);
        let statusCode = 500;
        let errorMessage = "Error interno del servidor al procesar la compra.";

        if (err.message.includes("Stock insuficiente")) {
            statusCode = 400;
            errorMessage = err.message;
        }

        return res.status(statusCode).json({
            error: errorMessage,
            details: err.message,
        });
    }
};

exports.crearCarrito = async (req, res) => {
    const { ListaProductos } = req.body;

    if (!Array.isArray(ListaProductos) || ListaProductos.length === 0) {
        return res.status(400).json({
            error: "La lista de productos no puede estar vacia",
        });
    }

    try {
        const productosConsolidados = {};
        for (const item of ListaProductos) {
            if (productosConsolidados[item.productoId]) {
                productosConsolidados[item.productoId] += item.cantidad;
            } else {
                productosConsolidados[item.productoId] = item.cantidad;
            }
        }

        const productosAActualizar = [];

        for (const productoId in productosConsolidados) {
            const cantidadSolicitada = productosConsolidados[productoId];

            if (!productoId || !cantidadSolicitada) {
                return res.status(400).json({
                    error: "Cada producto en la lista debe tener 'productoId' y 'cantidad'",
                });
            }

            const unProducto = await Producto.findById(productoId);

            if (!unProducto) {
                return res.status(404).json({
                    error: `Producto con ID ${productoId} no encontrado`,
                });
            }

            if (unProducto.stock < cantidadSolicitada) {
                return res.status(400).json({
                    error: `Stock insuficiente para el producto ${unProducto.nombre || productoId}. Stock disponible: ${unProducto.stock}, solicitado: ${cantidadSolicitada}`,
                });
            }

            productosAActualizar.push({
                producto: unProducto,
                cantidad: cantidadSolicitada
            });
        }
        
        const nuevoCarrito = new Carrito({ Productos: ListaProductos });
        const carritoGuardado = await nuevoCarrito.save();

        return res.status(201).json({
            message: "Carrito creado exitosamente",
            carrito: carritoGuardado,
        });

    } catch (err) {
        return res.status(500).json({
            error: "Error en la operación del carrito",
            details: err.message,
        });
    }
};