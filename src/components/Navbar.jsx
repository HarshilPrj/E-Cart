import { Link } from "react-router-dom";

const Navbar = ({ count, search, setSearch }) => {
    const handleChangeSearch = (value) => {
        setSearch(value);
    };

    return (
        <nav className="bg-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link className="text-white font-bold text-xl" to="/">
                        E-Commerce
                    </Link>
                    <button
                        className="md:hidden text-gray-400 hover:text-white focus:outline-none focus:text-white"
                        type="button"
                        aria-label="Menu"
                    >
                        <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                    <div className="hidden md:block">
                        <ul className="flex space-x-4">
                            <li>
                                <Link
                                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                                    to="/"
                                >
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                                    to="/cart"
                                >
                                    Cart ({count})
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium"
                                    to="/add-product"
                                >
                                    Add Product
                                </Link>
                            </li>
                            <li>
                                <input
                                    type="text"
                                    className="border-white bg-white outline-0 ml-2 rounded-md p-1"
                                    placeholder="Search Product..."
                                    value={search}
                                    onChange={(e) => handleChangeSearch(e.target.value)}
                                />
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
