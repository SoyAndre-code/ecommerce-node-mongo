const express = require("express");
const app = express();
const cors= require("cors");
const connectDB = require("./config/connectDB");
const producRouter = require("./routes/productorouter");
const carritoRouter = require("./routes/carritoRouter");
require('dotenv').config();

connectDB ();

app.use(express.json());
app.use(cors());


app.use("/api/productos", producRouter);
app.use("/api/carrito", carritoRouter);

app.listen(process.env.PORT || 5000, () => {
    console.log(`Servidor corriendo en el puerto ${process.env.PORT || 5000}`);
});