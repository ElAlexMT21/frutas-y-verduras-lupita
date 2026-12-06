-- BASE DE DATOS: FRUTAS Y VERDURAS LUPITA

CREATE DATABASE IF NOT EXISTS frutas_verduras_lupita
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE frutas_verduras_lupita;


-- TABLA DE USUARIOS

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(150) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    rol ENUM('cliente', 'admin') DEFAULT 'cliente',
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;


-- TABLA DE CATEGORIAS

CREATE TABLE IF NOT EXISTS categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL UNIQUE,
    descripcion VARCHAR(255),
    activa BOOLEAN DEFAULT TRUE
) ENGINE=InnoDB;


-- TABLA DE PRODUCTOS

CREATE TABLE IF NOT EXISTS productos (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    stock DECIMAL(10,3) NOT NULL DEFAULT 0,
    unidad ENUM('kg', 'pieza', 'manojo', 'paquete', 'litro')
        DEFAULT 'pieza',
    imagen_url VARCHAR(255),
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_producto_categoria
    FOREIGN KEY (id_categoria)
    REFERENCES categorias(id_categoria),

    CONSTRAINT chk_producto_precio
    CHECK (precio >= 0),

    CONSTRAINT chk_producto_stock
    CHECK (stock >= 0)
) ENGINE=InnoDB;


-- TABLA DE PEDIDOS

CREATE TABLE IF NOT EXISTS pedidos (
    id_pedido INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado ENUM(
        'pendiente',
        'confirmado',
        'preparando',
        'enviado',
        'entregado',
        'cancelado'
    ) DEFAULT 'pendiente',
    total DECIMAL(10,2) NOT NULL DEFAULT 0,
    observaciones TEXT,

    CONSTRAINT fk_pedido_usuario
    FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario),

    CONSTRAINT chk_pedido_total
    CHECK (total >= 0)
) ENGINE=InnoDB;


-- TABLA DE DETALLES DEL PEDIDO

CREATE TABLE IF NOT EXISTS detalle_pedido (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad DECIMAL(10,3) NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_detalle_pedido
    FOREIGN KEY (id_pedido)
    REFERENCES pedidos(id_pedido)
    ON DELETE CASCADE,

    CONSTRAINT fk_detalle_producto
    FOREIGN KEY (id_producto)
    REFERENCES productos(id_producto),

    CONSTRAINT chk_detalle_cantidad
    CHECK (cantidad > 0),

    CONSTRAINT chk_detalle_precio
    CHECK (precio_unitario >= 0),

    CONSTRAINT chk_detalle_subtotal
    CHECK (subtotal >= 0)
) ENGINE=InnoDB;


-- CATEGORIAS INICIALES

INSERT IGNORE INTO categorias (nombre, descripcion)
VALUES
('Frutas', 'Frutas frescas de temporada'),
('Verduras', 'Verduras frescas'),
('Hortalizas', 'Hortalizas para cocinar'),
('Otros productos', 'Productos adicionales de la tienda');