const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(bodyParser.json());
app.use(cors()); // Habilitar CORS para todas las rutas

const productos = [
    {id_prodcuto: 1,
    nombre: "Sillon de rosa",
    precio: 10.99,
    Image_url: "https://i.pinimg.com/736x/01/e3/d7/01e3d75c9ca1f9de8b878cf470e30724.jpg",
    },
    {id_prodcuto: 2,
    nombre: "Sillon de murcielago",
    precio: 15.99,
    Image_url: "https://i.pinimg.com/736x/ff/99/a2/ff99a2c20e542cc73fcde365339e1a74.jpg",
    },
    {id_prodcuto: 3,
    nombre: "Reloj pizza",
    precio: 20.99,
    Image_url: "https://i.pinimg.com/736x/c9/23/62/c92362074200d981c9164d4d7672ae03.jpg",
    },
    {id_prodcuto: 4,
    nombre: "Lampara de lava de crayon",
    precio: 25.99,
    Image_url: "https://i.pinimg.com/1200x/c6/29/f1/c629f1b2bc63f6ac0b68530535a0fc04.jpg",
    }   ,
    {id_prodcuto: 5,
    nombre: "Oso de goma",
    precio: 30.99,
    Image_url: "https://i.pinimg.com/736x/00/ab/25/00ab2536702f50bd89b402d01a0deddb.jpg",
    }
]
//carrito
let carrito = [];
let nextId = 1;

app.get('/productos', (req, res) => {
	res.json(productos); // envía el objeto literal al cliente
});
//Obtine un producto por id
app.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id_prodcuto === id);
    if (producto) {
        res.json(producto);
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});
//Obtener el carrito de compras
app.get('/carrito', (req, res) => {
    const carritoConProductos = carrito.map(item => {
        const producto = productos.find(p => p.id_prodcuto === item.producto_id);
        return {
            id: item.id,
            producto,
            cantidad: item.cantidad,
            subtotal: producto.precio * item.cantidad
        };
    });
    const total = carritoConProductos.reduce((acc, item) => acc + item.subtotal, 0);
    res.json({ items: carritoConProductos, total });
});
//Agregar un producto al carrito
app.post('/carrito', (req, res) => {
    const { producto_id, cantidad } = req.body;
    const existe = carrito.find(item => item.producto_id === producto_id);
    if (existe) {
        existe.cantidad += cantidad;
    } else {
        carrito.push({
            id: nextId++,
            producto_id,
            cantidad
        });
    }
    res.json({ message: 'Producto agregado al carrito', carrito });
});
//Eliminar un producto del carrito
app.delete('/carrito/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = carrito.find(i => i.id === id);
    if (!item) {
        return res.status(404).json({ error: 'Item no encontrado' });
    }
    if (item.cantidad > 1) {
        item.cantidad -= 1; // 👈 resta uno
    } else {
        carrito = carrito.filter(i => i.id !== id); // 👈 elimina si es el último
    }
    res.json({ message: 'Carrito actualizado', carrito });
});

app.delete('/carrito', (req, res) => {
    carrito = [];
    res.json({ message: 'Carrito eliminado', carrito });
});

// TODO: CREAR AQUÍ LOS DEMÁS MÉTODOS
app.listen(3000, () => {
	console.log('El servidor está escuchando en el puerto 3000');
});
