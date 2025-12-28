import { useNavigate } from "react-router-dom";

export default function ProductCard({ product, cart, setCart }) {
    const navigate = useNavigate();

    const addToCart = () => {
        const exists = cart.find((item) => item.id === product.id);

        if (exists) {
            setCart(cart.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item)));
        } else {
            setCart([...cart, { ...product, qty: 1 }]);
        }
    };

    const isDisabled = cart.find((item) => item.id === product.id);

    return (
        <div className="border p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
            <div className="relative overflow-hidden rounded-md">
                <img
                    src={
                        product.image ||
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOtjqFKVwZWNCqI33H1OWcsUaZYww6FLLFAw&s"
                    }
                    className="h-48 w-full object-cover transform hover:scale-105 transition-transform duration-300"
                    alt={product.name}
                />
            </div>
            <div className="mt-4">
                <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                <p className="text-lg font-semibold text-blue-600 mt-2">₹ {product.price}</p>
                <div className="flex gap-2 mt-4">
                    <button
                        disabled={isDisabled}
                        onClick={addToCart}
                        className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-md hover:bg-blue-700 transition-colors duration-300 font-medium cursor-pointer disabled:opacity-50"
                    >
                        Add To Cart
                    </button>
                    <button
                        onClick={() => navigate("/add-product", { state: { product } })}
                        className="bg-green-600 text-white px-4 py-2.5 rounded-md hover:bg-green-700 transition-colors duration-300 font-medium cursor-pointer"
                    >
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
}
