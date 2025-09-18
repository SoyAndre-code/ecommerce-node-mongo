export const API_BASE_URL = 'http://localhost:5000/api'; 


export async function getProducts() { 
    try {
        const response = await fetch(`${API_BASE_URL}/productos`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.productos; 
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

export async function createCart(products) { 
    try {
        const response = await fetch(`${API_BASE_URL}/carrito`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ListaProductos: products }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`HTTP error! status: ${response.status}, details: ${errorData.error}`);
        }
        const data = await response.json();
        return data.carrito;
    } catch (error) {
        console.error('Error creating cart:', error);
        alert(`Error al crear el carrito: ${error.message}`);
        return null;
    }
}


export async function getCarts() { 
    try {
        const response = await fetch(`${API_BASE_URL}/carrito`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.carritos;
    } catch (error) {
        console.error('Error fetching carts:', error);
        return [];
    }
}


export async function purchaseCart(cartId) { 
    try {
        const response = await fetch(`${API_BASE_URL}/carrito/comprar/${cartId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`HTTP error! status: ${response.status}, details: ${errorData.error}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error purchasing cart:', error);
        alert(`Error al realizar la compra: ${error.message}`);
        return null;
    }
}

export async function addProduct(productData) { 
    try {
        const response = await fetch(`${API_BASE_URL}/productos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`HTTP error! status: ${response.status}, details: ${errorData.error}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error adding product:', error);
        alert(`Error al agregar el producto: ${error.message}`);
        return null;
    }
}