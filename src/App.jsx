import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { useState } from "react";

function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [search, setSearch] = useState("");

    return (
        <BrowserRouter>
            <Navbar count={cart?.length} search={search} setSearch={setSearch} />
            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            products={products}
                            setProducts={setProducts}
                            cart={cart}
                            setCart={setCart}
                            search={search}
                        />
                    }
                />
                <Route path="/add-product" element={<AddProduct products={products} setProducts={setProducts} />} />
                <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
