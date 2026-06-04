import ProductGrid from "../components/ProductGrid";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

function Wishlist() {
  const { wishlist } = useWishlist();

  const favoriteProducts = products.filter(
    (product) =>
      wishlist.includes(product.id)
  );

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>

      {favoriteProducts.length === 0 ? (
        <h3>No favorite items yet.</h3>
      ) : (
        <ProductGrid
          products={favoriteProducts}
        />
      )}
    </div>
  );
}

export default Wishlist;