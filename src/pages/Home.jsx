import ProductCard from "../components/ProductCard";

export default function Home({ products, setCart, cart, search }) {
    const filteredProducts = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
            {filteredProducts?.map((p) => (
                <ProductCard key={p.id} product={p} cart={cart} setCart={setCart} />
            ))}
            {filteredProducts?.length === 0 && products?.length > 0 && (
                <h2 className="text-center col-span-3 text-gray-600">No products found matching "{search}"</h2>
            )}
            {products?.length === 0 && (
                <h2 className="text-center col-span-3 text-gray-600">
                    No Products Available. Please add some products.
                </h2>
            )}
        </div>
    );
}
