import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useCart() || {};

  const { toggleWishlist, isFavorite } = useWishlist() || {};

  return (
    <article className="product-card fade-in">
      <button
        className="wishlist-btn"
        onClick={() => toggleWishlist?.(product?.id)}
      >
        {isFavorite?.(product?.id) ? "❤️" : "🤍"}
      </button>

      <Link
        to={`/product/${product.id}`}
      >
        <img src={product?.image} alt={product?.title} />
      </Link>

      <h3>{product.title}</h3>

      <p className="rating">
        ⭐ {product.rating}
      </p>

      <p className="price">
        ${product.price}
      </p>

      <p className="description">
        {product.description}
      </p>

      <button
        className="cart-btn"
        onClick={() => addToCart?.(product)}
      >
        Add To Cart
      </button>
    </article>
  );
}

export default ProductCard;