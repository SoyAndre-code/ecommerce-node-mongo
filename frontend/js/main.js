import { API_BASE_URL, createCart, purchaseCart } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    if (path.includes('productos.html')) {
        loadProducts();
    } else if (path.includes('carrito.html')) {
        loadCartPage();
    } 

    activateNavLink();
});

function activateNavLink() {
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

async function loadProducts(containerId = 'productos-container') {
    const productsContainer = document.getElementById(containerId);
    if (!productsContainer) return;

    productsContainer.innerHTML = '<p class="text-center text-muted">Cargando productos...</p>';

    try {
        const response = await fetch(`${API_BASE_URL}/productos`);
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }
        const data = await response.json();
        let products = data.productos;

        if (containerId === 'productos-destacados-container') {
            products = products.slice(0, 3);
        }

        if (products && Array.isArray(products) && products.length > 0) {
            productsContainer.innerHTML = '';
            products.forEach(product => {
                let ofertaBadge = '';
                if (product.Descuento) {
                    ofertaBadge = `<span class="badge bg-success ms-2">Oferta</span>`;
                }

                const currentPriceHtml = `<p class="card-price">$${product.precio.toFixed(2)} ${ofertaBadge}</p>`;

                const isProductOutOfStock = product.stock <= 0;
                const buttonDisabledAttribute = isProductOutOfStock ? 'disabled' : '';
                const buttonText = isProductOutOfStock ? 'Agotado' : 'Agregar al carrito';
                const buttonClass = isProductOutOfStock ? 'btn-secondary' : 'btn-primary';

                const cardCol = document.createElement('div');
                cardCol.classList.add('col-md-6', 'col-lg-4', 'mb-4');

                cardCol.innerHTML = `
                    <div class="card h-100">
                        <img src="${product.imageUrl || 'assets/img/default-product.jpg'}" class="card-img-top" alt="${product.nombre}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${product.nombre}</h5>
                            <p class="card-text">${product.descripcion || 'Sin descripción.'}</p>
                            ${currentPriceHtml}
                            <p class="card-stock text-muted">Stock: ${product.stock}</p>
                            <button class="btn ${buttonClass} mt-auto"
                                data-product-id="${product._id}"
                                data-product-name="${product.nombre}"
                                data-product-price="${product.precio}"
                                data-product-stock="${product.stock}"
                                ${buttonDisabledAttribute}>
                                ${buttonText}
                            </button>
                        </div>
                    </div>
                `;
                productsContainer.appendChild(cardCol);
            });

            document.querySelectorAll('.btn-primary').forEach(button => {
                if (!button.disabled) {
                    button.addEventListener('click', (event) => {
                        const productId = event.target.dataset.productId;
                        const productName = event.target.dataset.productName;
                        const productPrice = parseFloat(event.target.dataset.productPrice);
                        const productStock = parseInt(event.target.dataset.productStock);

                        if (productStock > 0) {
                            addProductToCart({
                                _id: productId,
                                nombre: productName,
                                precio: productPrice,
                                cantidad: 1
                            });
                        } else {
                            console.warn(`Intento de agregar producto agotado: ${productName}`);
                        }
                    });
                }
            });

        } else {
            productsContainer.innerHTML = '<p class="text-center text-muted">No hay productos disponibles.</p>';
        }
    } catch (error) {
        console.error('Error al cargar los productos:', error);
        productsContainer.innerHTML = `<p class="text-center text-danger">Error al cargar los productos: ${error.message}. Por favor, intente de nuevo más tarde.</p>`;
    }
}

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function saveCart() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function addProductToCart(productToAdd) {
    const existingProductIndex = carrito.findIndex(item => item._id === productToAdd._id);

    if (existingProductIndex > -1) {
        carrito[existingProductIndex].cantidad++;
    } else {
        carrito.push(productToAdd);
    }
    saveCart();
    updateCartDisplay();
    console.log('Carrito actual:', carrito);
}

function removeProductFromCart(productId) {
    carrito = carrito.filter(item => item._id !== productId);
    saveCart();
    updateCartDisplay();
}

function updateProductQuantity(productId, newQuantity) {
    const product = carrito.find(item => item._id === productId);
    if (product) {
        product.cantidad = newQuantity;
        if (product.cantidad <= 0) {
            removeProductFromCart(productId);
        }
        saveCart();
        updateCartDisplay();
    }
}

function clearCart() {
    carrito = [];
    saveCart();
    updateCartDisplay();
}

function calculateTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

function updateCartDisplay() {
    const carritoItemsContainer = document.getElementById('carrito-items');
    const carritoTotalContainer = document.getElementById('carrito-total');

    if (!carritoItemsContainer || !carritoTotalContainer) return;

    if (carrito.length === 0) {
        carritoItemsContainer.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted">El carrito está vacío.</td>
            </tr>
        `;
        carritoTotalContainer.querySelector('td:last-child').textContent = '$0.00';
        return;
    }

    carritoItemsContainer.innerHTML = '';
    carrito.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.nombre}</td>
            <td>$${item.precio.toFixed(2)}</td>
            <td>
                <input type="number" class="form-control form-control-sm quantity-input"
                        value="${item.cantidad}" min="1" data-product-id="${item._id}" style="width: 70px;">
            </td>
            <td>$${(item.precio * item.cantidad).toFixed(2)}</td>
            <td>
                <button class="btn btn-danger btn-sm remove-item-btn" data-product-id="${item._id}">Eliminar</button>
            </td>
        `;
        carritoItemsContainer.appendChild(row);
    });

    const total = calculateTotal();
    carritoTotalContainer.querySelector('td:last-child').textContent = `$${total.toFixed(2)}`;

    document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.target.dataset.productId;
            removeProductFromCart(productId);
        });
    });

    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', (event) => {
            const productId = event.target.dataset.productId;
            const newQuantity = parseInt(event.target.value);
            if (!isNaN(newQuantity) && newQuantity >= 0) {
                updateProductQuantity(productId, newQuantity);
            } else {
                event.target.value = carrito.find(item => item._id === productId).cantidad;
            }
        });
    });
}

function loadCartPage() {
    updateCartDisplay();
    
    const vaciarCarritoBtn = document.getElementById('vaciar-carrito-btn');
    if (vaciarCarritoBtn) {
        vaciarCarritoBtn.addEventListener('click', clearCart);
    }

    const finalizarCompraBtn = document.getElementById('finalizar-compra-btn');
    if (finalizarCompraBtn) {
        finalizarCompraBtn.addEventListener('click', async () => {
            if (carrito.length === 0) {
                alert('Tu carrito está vacío. Agrega productos antes de finalizar la compra.');
                return;
            }
            
            const itemsParaBackend = carrito.map(item => ({
                productoId: item._id,
                cantidad: item.cantidad
            }));

            try {
                const nuevoCarritoResponse = await createCart(itemsParaBackend);

                if (nuevoCarritoResponse && nuevoCarritoResponse._id) {
                    const compraConfirmada = await purchaseCart(nuevoCarritoResponse._id);

                    if (compraConfirmada) {
                        alert('¡Compra realizada con éxito!');
                        clearCart();
                        window.location.href = 'index.html';
                    } else {
                        console.error('Error al finalizar la compra en el backend.');
                    }
                } else {
                    alert('Error al crear el carrito antes de la compra.');
                    console.error('Detalles del error al crear el carrito:', nuevoCarritoResponse);
                }

            } catch (error) {
                console.error('Error de conexión o del servidor:', error);
                alert('Ocurrió un error de conexión al intentar finalizar la compra. Inténtalo de nuevo.');
            }
        });
    }
}