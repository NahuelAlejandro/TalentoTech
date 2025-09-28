const endPoint = process.argv.slice(2)

const BASE_URL = "https://fakestoreapi.com/"

const HTTP = {
    GET: async (url) => {
        const data = await fetch(`${BASE_URL}${url}`).then(response => response.json())
        return data
    },
    POST: async (url) => {
        const [__,_,title, price, category] = endPoint
        const newProduct = {
            title: title,
            price: price,
            category: category,
        }
       const data = await fetch(`${BASE_URL}${url}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProduct)
        }).then(response => response.json()) 
        return data
    },
    DELETE: async (url) => {
        const data = await fetch(`${BASE_URL}${url}`, {
            method: "DELETE"
        }).then(response => response.json())
        return data 
    }
}

const API_CALL = async () => {
    const [method, url] = endPoint
    try {
        const products = await HTTP[method](url)
        console.log(products)
    } catch (error) {
        console.log(error)
    }
}

API_CALL()
