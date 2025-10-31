CREATE DATABASE taller_productos;

USE taller_productos;


CREATE TABLE productos (

  id INT AUTO_INCREMENT PRIMARY KEY,

  nombre VARCHAR(100),

  precio DECIMAL(10,2),

  categoria VARCHAR(50)

);




