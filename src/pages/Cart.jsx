export default function Cart({ cart, setCart }) {
    const updateQty = (id, qty) => {
        setCart(cart.map((item) => (item.id === id ? { ...item, qty: +qty } : item)));
    };

    const incrementQty = (id, currentQty) => {
        updateQty(id, currentQty + 1);
    };

    const decrementQty = (id, currentQty) => {
        if (currentQty > 1) {
            updateQty(id, currentQty - 1);
        }
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="p-6 max-w-2xl mx-auto bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">My Cart</h1>
            {cart?.map((item) => (
                <div
                    key={item.id}
                    className="flex justify-between items-center mb-4 p-4 border rounded-lg hover:bg-gray-50"
                >
                    <div className="flex items-center gap-4">
                        <h3 className="font-medium text-gray-800">{item.name}</h3>
                        <img src={item?.image} className="h-10 w-full object-cover" />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center border rounded-md">
                            <button
                                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-l-md cursor-pointer"
                                onClick={() => decrementQty(item.id, item.qty)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                            <input
                                type="number"
                                value={item.qty}
                                min="1"
                                className="w-16 p-2 text-center focus:outline-none"
                                onChange={(e) => updateQty(item.id, e.target.value)}
                            />
                            <button
                                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-r-md cursor-pointer"
                                onClick={() => incrementQty(item.id, item.qty)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className="font-medium text-gray-800">₹{item.price * item.qty}</p>
                    </div>
                </div>
            ))}
            <div className="mt-6 pt-6 border-t">
                <h2 className="text-2xl font-bold text-gray-800">Total: ₹{total}</h2>
            </div>
        </div>
    );
}
