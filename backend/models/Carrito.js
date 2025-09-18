const mongoose = require("mongoose");

const carritoSchema = new mongoose.Schema ({
    estado: {
    type: String,
    enum: ["pendiente", "comprado"],
    default: "pendiente",
 },
    Productos:[
        {
         productoId:{
            type:mongoose.Schema.Types.ObjectId,
             ref:"Producto", 
             required: true ,
            },
         cantidad: { type: Number, required: true },

        },
 ],
});

module.exports = mongoose.model("carrito", carritoSchema); 