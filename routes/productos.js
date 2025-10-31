const express = require('express');
const router = express.Router();
const connection = require('../db/conexion');

// Agregar un nuevo producto
router.post('/agregar', (req, res) => {
    const { nombre, precio, categoria } = req.body;
    

    if (!nombre || !precio || !categoria) {
        return res.status(400).json({ 
            success: false, 
            message: 'Todos los campos son obligatorios' 
        });
    }

    const sql = 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)';
    
    connection.query(sql, [nombre, precio, categoria], (error, results) => {
        if (error) {
            console.error('Error insertando producto:', error);
            return res.status(500).json({ 
                success: false, 
                message: 'Error al agregar producto' 
            });
        }
        
        res.json({ 
            success: true, 
            message: 'Producto agregado correctamente',
            id: results.insertId 
        });
    });
});


// Obtener todos los productos
router.get('/', (req, res) => {
    const sql = 'SELECT * FROM productos ORDER BY id ASC';
    
    connection.query(sql, (error, results) => {
        if (error) {
            console.error('Error obteniendo productos:', error);
            return res.status(500).json({ 
                success: false, 
                message: 'Error al obtener productos' 
            });
        }
        
        res.json({ 
            success: true, 
            productos: results 
        });
    });
});

module.exports = router;