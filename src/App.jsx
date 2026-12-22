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
    const [foundPassword, setFoundPassword] = useState(0);
    const [buttonClicked, setButtonClicked] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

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

    const tryLogin = async () => {
        for (let i = 0; i < 10000; i++) {
            try {
                const response = await axios.get(`http://localhost:9002/login?username=shai@gmail.com&password=${i}`);
                if (response.data === true) {
                    setFoundPassword(i);
                    break; // עוצר את הלולאה ברגע שנמצאה הסיסמה
                }
            } catch (error) {
                console.error("Request failed:", error);
            }
        }
    };


    const getAllProducts = () => {
        axios.get("http://localhost:9002/products")
            .then(response => {
                setProducts(response.data)
            })
    }

    const getAllCategories = () => {
        axios.get("http://localhost:9002/categories")
            .then(response => {
                debugger
                setCategories(response.data)
            })
    }

    const login = () => {
        axios.get("http://localhost:9002/login?username=" + username + "&password=" + password
         + "&token=" + "111425");
    }

    return (
        <>
            <input placeholder={"Enter username: "} value={username} onChange={(event) => {
                setUsername(event.target.value)
            }}/>
            <input placeholder={"Enter password: "} value={password} onChange={(event) => {
                setPassword(event.target.value)
            }}/>

            <button onClick={() => {
                setButtonClicked(true)
            }}>
                Login
            </button>
            {
                buttonClicked &&
                <ImageChallenge onToken={checkRecaptcha} />
            }
            {
                activeCategory
            }

        </>
    )
}

export default App
