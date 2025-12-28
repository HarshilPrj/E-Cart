import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function AddProduct({ products, setProducts }) {
    const [form, setForm] = useState({ name: "", price: "", image: "" });
    const navigate = useNavigate();
    const location = useLocation();
    const productToUpdate = location.state?.product;

    useEffect(() => {
        if (productToUpdate) {
            setForm({
                name: productToUpdate.name,
                price: productToUpdate.price.toString(),
                image: productToUpdate.image
            });
        }
    }, [productToUpdate]);

    const submit = () => {
        if (productToUpdate) {
            setProducts(products.map(p => 
                p.id === productToUpdate.id 
                    ? { ...form, id: productToUpdate.id, price: +form.price }
                    : p
            ));
        } else {
            setProducts([...products, { ...form, id: Date.now(), price: +form.price }]);
        }
        navigate('/');
    };

    return (
        <div className="p-6 max-w-md mx-auto space-y-4">
            <input
                className="border p-2 w-full"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
                className="border p-2 w-full"
                placeholder="Price"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <input
                className="border p-2 w-full"
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
            <button onClick={submit} className="bg-green-600 text-white w-full py-2 rounded cursor-pointer">
                {productToUpdate ? 'Update Product' : 'Save Product'}
            </button>
        </div>
    );
}
