const express = require("express");
const { 
    obtenerProductos,
    agregarproductos, 
    obtenerOfertas, 
} = require("../controllers/productocontroller");
const router = express.Router();

router.get ("/",obtenerProductos);
router.post("/",agregarproductos);
router.get("/ofertas",obtenerOfertas);

module.exports =router;






