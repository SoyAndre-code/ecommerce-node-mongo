const express = require('express');
const { crearCarrito,
        obtenerCarritos,
        comprarCarrito 
    } = require('../controllers/carritoController');
const router = express.Router();

router.get('/', obtenerCarritos);
router.post('/', crearCarrito);
router.post('/comprar/:id', comprarCarrito);

module.exports = router;