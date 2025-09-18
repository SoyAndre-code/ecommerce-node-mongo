const mongoose = require('mongoose');


const productoSchema = new mongoose.Schema({
    nombre:{type: String, required: true },
    precio:{type: Number, required: true },
    descripcion:{type: String},
    stock:{type: Number, default: 0, min: 0 },
    Descuento:{type:Boolean, default: false },
    imageUrl: {type: String, default: '' } ,
});

module.exports = mongoose.model('Producto', productoSchema);

