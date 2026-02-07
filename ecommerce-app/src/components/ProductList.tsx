import ProductCard from "./ProductCard";
import type { Product } from "../types/product";

type Props = {
    products: Product[];
    onAddToCart: (product: Product) => void; 
};

function ProductList({ products, onAddToCart }: Props) {
    return (
        <div
            style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
            }}
        >
            {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
        </div>
    );
}

export default ProductList;
