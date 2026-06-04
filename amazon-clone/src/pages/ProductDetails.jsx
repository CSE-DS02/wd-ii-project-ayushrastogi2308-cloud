import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } =
    useCart();

  const product = products.find(
    (item) =>
      item.id === Number(id)
  );

  if (!product) {
    return (
      <h2>
        Product not found.
      </h2>
    );
  }

  return (
    <div className="product-details">
      <img
        src={product.image}
        alt={product.title}
      />

      <div>
        <h1>{product.title}</h1>

        <h2>
          ${product.price}
        </h2>

        <p>
          ⭐ {product.rating}
        </p>

        <p>
          {product.description}
        </p>

        <button
          onClick={() =>
            addToCart(product)
          }
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;