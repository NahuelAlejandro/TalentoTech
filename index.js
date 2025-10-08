const endPoint = process.argv.slice(2)

const BASE_URL = "https://fakestoreapi.com/"

const fieldValidation =(condition, errorMessage)=>{
if(!condition) throw new Error(errorMessage);

}

const HTTP = {
    GET: async (url) => {
        const data = await fetch(`${BASE_URL}${url}`).then(response => response.json())
        return data
    },
    POST: async (url) => {
        const [title, price, category] = endPoint.slice(2, 5)
        fieldValidation(title, "Title is required.");
        fieldValidation(price, "Price is required.");
        fieldValidation(category, "Category is required.");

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
    const HTTP_METHOD_AVAILABLE = ["GET", "POST", "DELETE"]
    fieldValidation(method, "Method is required."); 
    fieldValidation(HTTP_METHOD_AVAILABLE.includes(method), "The available http methods are: GET, POST, DELETE");
    try {
        const products = await HTTP[method](url)
        console.log(products)
    } catch (error) {
        console.log(error)
    }
}

API_CALL()
