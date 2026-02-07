import { useState } from "react";
import productsData from "./data/products.json";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import type { Product } from "./types/product";
function App() {
    const [searchTerm, setSearchTerm] = useState("");
    const [cart, setCart] = useState<Product[]>([]);

    const products: Product[] = productsData;

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddToCart = (product: Product) => {
        setCart([...cart, product]);
    };

    const totalPrice = cart.reduce((sum, item) => {
        const priceNumber = Number(item.price.replace("$", ""));
        return sum + priceNumber;
    }, 0);

    return (
        <div style={{ padding: "24px" }}>
            <h1>E-commerce Demo</h1>
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <p>
                Cart: {cart.length} items — Total: ${totalPrice.toFixed(2)}
            </p>
            <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
       </div>
  );
}

export default App;
