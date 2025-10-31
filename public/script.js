document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formProducto');
    const mensajeDiv = document.getElementById('mensaje');
    const cuerpoTabla = document.getElementById('cuerpoTabla');


    cargarProductos();


    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const producto = {
            nombre: formData.get('nombre'),
            precio: parseFloat(formData.get('precio')),
            categoria: formData.get('categoria')
        };

        agregarProducto(producto);
    });


    function agregarProducto(producto) {
        fetch('/api/productos/agregar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(producto)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                mostrarMensaje('Producto agregado correctamente', 'exito');
                form.reset();
                cargarProductos(); 
            } else {
                mostrarMensaje(data.message || 'Error al agregar producto', 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            mostrarMensaje('Error de conexión', 'error');
        });
    }

    // Función para cargar productos
    function cargarProductos() {
        fetch('/api/productos')
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    mostrarProductos(data.productos);
                } else {
                    console.error('Error al cargar productos:', data.message);
                }
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }

    function mostrarProductos(productos) {
        cuerpoTabla.innerHTML = '';
        
        if (productos.length === 0) {
            cuerpoTabla.innerHTML = '<tr><td colspan="4" style="text-align: center;">No hay productos registrados</td></tr>';
            return;
        }

        productos.forEach(producto => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${producto.id}</td>
                <td>${producto.nombre}</td>
                <td>$${parseFloat(producto.precio).toFixed(2)}</td>
                <td>${producto.categoria}</td>
            `;
            cuerpoTabla.appendChild(fila);
        });
    }


    function mostrarMensaje(texto, tipo) {
        mensajeDiv.textContent = texto;
        mensajeDiv.className = `mensaje ${tipo}`;
        
        setTimeout(() => {
            mensajeDiv.textContent = '';
            mensajeDiv.className = 'mensaje';
        }, 5000);
    }
});