const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    mongoose
    .connect(process.env.MONGO_URI)
    .then((result) => {
        console.log('Conectado a la base de datos MongoDB');
    })
    .catch((error) => {
        console.error('Error al conectar a la base de datos MongoDB:', error.message);
        process.exit(1); 
    });
}

module.exports = connectDB;