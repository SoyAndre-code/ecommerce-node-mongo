const producto = require("../models/Producto");

exports.obtenerProductos = (req, res) => {
    producto.find()
        .then((result) => {
            return res.status(200).json({
                productos: result 
            });
        })
        .catch((err) => {
            console.error("Error al obtener los productos:", err); 
            res.status(500).json({
                error: "Error al obtener los productos",
                details: err.message,
            });
        });
};

exports.agregarproductos = async (req, res) => {
    const { nombre, precio, descripcion, stock, Descuento, imageUrl } = req.body; 
    console.log("Recibido en req.body:", req.body);
    console.log("Valor de Descuento (después de desestructurar):", Descuento);
    console.log("Tipo de Descuento:", typeof Descuento);

    try {
        const productoExistente = await producto.findOne({ nombre });

        if (productoExistente) {
            return res.status(400).json({
                error: "El producto ya existe",
            });
        }
        const valorDescuento = Descuento === true || Descuento === 'true'; 
        
        const nuevoProducto = new producto({
            nombre,
            precio,
            descripcion,
            stock,
            Descuento: valorDescuento,
            imageUrl: imageUrl || '' 
        });

        const productoGuardado = await nuevoProducto.save();

        return res.status(201).json({
            message: "Producto agregado exitosamente",
            producto: productoGuardado,
        });

    } catch (err) {
        console.error("Error en agregarproductos:", err);
        return res.status(500).json({
            error: "Error al agregar el producto",
            details: err.message,
        });
    }
};

exports.obtenerOfertas = (req, res) => {
    producto.find()
        .then((result) => {
            const productosConDescuento = result.filter(
                (prod) => prod.Descuento
            );
            return res.status(200).json({
                productos: productosConDescuento, 
            });
        })
        .catch((err) => {
            console.error("Error al obtener los productos con descuento:", err); 
            res.status(500).json({
                error: "Error al obtener los productos con descuento",
                details: err.message,
            });
        });
};