import type { Product } from "../types/product";

type Props = {
    product: Product;
    onAddToCart: (product: Product) => void; 
};

function ProductCard(props: Props) {
    const { product, onAddToCart } = props;

    return (
        <div
            style={{
                border: "1px solid #ddd",
                padding: "12px",
                borderRadius: "8px",
                width: "200px",
            }}
        >
            <img
                src={product.image || "http://dummyimage.com/200x200.png/cccccc/ffffff"}
                alt={product.name}
                style={{ width: "100%", height: "auto" }}
            />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button
                style={{ marginTop: "8px", padding: "6px 12px" }}
                onClick={() => onAddToCart(product)}
            >
                Add to Cart
            </button>
        </div>
    );
}

export default ProductCard;
