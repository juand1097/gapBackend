const request = require('supertest')
const app = require('./app')

describe('GET /productsByTitle', () => {
    it('should return products sorted by title', async () => {
        const response = await request(app).get('/productsByTitle')

        expect(response.status).toBe(200)
        response.body.forEach(product => {
            expect(product).toHaveProperty('title')
            expect(product).toHaveProperty('description')
            expect(product).toHaveProperty('category')
            expect(product).toHaveProperty('image')
            expect(product).toHaveProperty('rating')
        })

        const titles = response.body.map(p => p.title)
        const sortedTitles = [...titles].sort((a, b) => a.localeCompare(b))
        expect(titles).toEqual(sortedTitles)
    })
})

describe('GET /productCategories', () => {
    it('should return a list of product categories', async () => {
        const response = await request(app).get('/productCategories')

        expect(response.status).toBe(200)
        expect(Array.isArray(response.body)).toBe(true)

        response.body.forEach(item => {
            expect(item).toHaveProperty('category')
        })
    })

})


describe('GET /topProductsByPrice', () => {
    it('should return top 10 most expensive products', async () => {
        const response = await request(app).get('/topProductsByPrice')

        expect(response.status).toBe(200)
        expect(Array.isArray(response.body)).toBe(true)

        expect(response.body.length).toBeLessThanOrEqual(10)

        response.body.forEach((product, index, arr) => {

            // Verify descending order by price
            if (index > 0) {
                expect(arr[index - 1].price).toBeGreaterThanOrEqual(product.price)
            }
        })
    })
})



describe('GET /productCategoryByRating', () => {
    it('should return the category with the highest rating priority', async () => {
        const response = await request(app).get('/productCategoryByRating')

        expect(response.status).toBe(200)
        expect(Array.isArray(response.body)).toBe(true)

        expect(response.body.length).toBe(1)

        const result = response.body[0]

        expect(result).toHaveProperty('category')
        expect(result).toHaveProperty('rating')
        expect(result.rating).toHaveProperty('rate')
        expect(result.rating).toHaveProperty('count')

    })
})


describe('GET /productCheapest', () => {
    it('should return the product with the lowest price', async () => {


        const response = await request(app).get('/productCheapest')
        expect(response.body.length).toBe(2)
        expect(response.body[0]).toHaveProperty('price')
        expect(response.status).toBe(200)
    })
})