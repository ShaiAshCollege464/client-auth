import './App.css'
import axios from "axios";
import {useEffect, useState} from "react";
import ImageChallenge from "./ImageChallenge.jsx";

async function checkRecaptcha(token) {
    const response = await axios.post("http://localhost:9002/check", new URLSearchParams({token}));
    console.log("Server response:", response.data);
}
//https://shaitest-production-3066.up.railway.app/send-sms?token=fdklbnf;kahnfdk;ahdh&phoneNumber=&message=
function App() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState(0);

    useEffect(() => {
        getAllCategories();
    }, []);

    useEffect(() => {
        if (activeCategory == 0) {
            getAllProducts();
        } else {
            getProductsByCategory();
        }
    }, [activeCategory]);


    const getProductsByCategory = () => {
        axios.get("http://localhost:9002/products-by-category?categoryId=" + activeCategory)
            .then(response => {
                setProducts(response.data)
            })
    }

    const getAllProducts = () => {
        axios.get("http://localhost:9002/products")
            .then(response => {
                setProducts(response.data)
            })
    }

    const getAllCategories = () => {
        axios.get("http://localhost:9002/categories")
            .then(response => {
                setCategories(response.data)
            })
    }

    return (
        <>
            {/*<ImageChallenge onToken={checkRecaptcha} />*/}
            {
                activeCategory
            }
            Products: {products.length}
            {
                products.map(item => {
                    return (
                        <div>
                            <span>{item.name}</span>
                        </div>
                    )
                })
            }
            Categories: {categories.length}
            <button onClick={() => {
                setActiveCategory(0)
            }}>
                All Categories
            </button>
            {
                categories.map(item => {

                    return (
                        <div>
                            <button  style={{
                                fontWeight: item.id === activeCategory ? "bold" : "regular",
                            }} onClick={() => {
                                setActiveCategory(item.id)
                            }}>
                                {item.name}
                            </button>
                        </div>
                    )
                })
            }
        </>
    )
}

export default App
