const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
    { id: 1, name: 'Laptop', price: 500000 },
    { id: 2, name: 'Phone', price: 250000 },
    { id: 3, name: 'Headphones', price: 35000 }
];

let nextId = 4;



app.post('/products', (req, res) => {
    const { name, price } = req.body;

    if (!name || typeof price !== 'number' || price < 0) {
        return res.status(400).json({
            message: 'Valid name and price are required'
        });
    }

    const newProduct = {
        id: nextId++,
        name,
        price
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
});
app.get('/products', (req, res) => {
    res.status(200).json(products);
});

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json(product);
});

app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, price } = req.body;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    if (!name || typeof price !== 'number' || price < 0) {
        return res.status(400).json({
            message: 'Valid name and price are required'
        });
    }

    product.name = name;
    product.price = price;

    res.status(200).json({
        message: 'Product updated successfully',
        product
    });
});

app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products = products.filter(p => p.id !== id);

    res.status(200).json({
        message: 'Product deleted successfully'
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});