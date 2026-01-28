const fs = require('fs')
const productosJson = JSON.parse(fs.readFileSync('products.json', 'utf-8'))


const express = require('express')
const cors = require("cors");

const { title } = require('process')
const { count } = require('console')
const app = express()
const port = 8080

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello world')
})


app.get('/productsByTitle', (req, res) => {
    const productos = productosJson.map(product => {
        return {
            title: product.title,
            id: product.id,
            price: product.price,
            description: product.description,
            category: product.category,
            image: product.image,
            rating: product.rating,
        }
    }).sort((a, b) => a.title.localeCompare(b.title))

    res.json(productos)
})

app.get('/productCategories', (req, res) => {
    const categorias = productosJson.map(product => {
        return {
            category: product.category
        }
    })

    res.json(categorias)
})

app.get('/topProductsByPrice', (req, res) => {
    const productos = productosJson
        .map(product => ({
            title: product.title,
            id: product.id,
            price: product.price,
            description: product.description,
            category: product.category,
            image: product.image,
            rating: product.rating,
        }))
        .sort((a, b) => b.price - a.price) 
        .slice(0, 10); 

    res.json(productos);

})

app.get('/productCategoryByRating', (req, res) => {
    const productos = productosJson.map(product => {
        return {
            category: product.category,
            rating: product.rating,
        }
    }).sort((a, b) => b.rating.rate - a.rating.rate).sort((a, b) => b.rating.count - a.rating.count).slice(0, 1);
    res.json(productos)

})

app.get('/productCheapest', (req, res) => {
    let productos = productosJson.map(product => {
        return {
            title: product.title,
            id: product.id,
            price: product.price,
            description: product.description,
            category: product.category,
            image: product.image,
            rating: product.rating,
        }
    });

    const mostExpensive = productos.sort((a, b) => b.price - a.price).slice(0, 1)

    const cheapest = productos.sort((a, b) => a.price - b.price).slice(0, 1)

    productos = [];
    productos.push(mostExpensive[0]);
    productos.push(cheapest[0]);



    res.json(productos)

})

module.exports = app

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})





