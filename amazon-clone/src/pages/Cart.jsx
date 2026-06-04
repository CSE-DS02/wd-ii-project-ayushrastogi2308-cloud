import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <h2 className="empty-cart">
        Your cart is empty.
      </h2>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="cart-item"
        >
          <img
            src={item.image}
            alt={item.title}
          />

          <div>
            <h3>{item.title}</h3>

            <p>${item.price}</p>

            <div className="qty">
              <button
                onClick={() =>
                  decreaseQuantity(
                    item.id
                  )
                }
              >
                -
              </button>

              <span>
                {item.quantity}
              </span>

              <button
                onClick={() =>
                  increaseQuantity(
                    item.id
                  )
                }
              >
                +
              </button>
            </div>

            <button
              onClick={() =>
                removeFromCart(
                  item.id
                )
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>
        Total: $
        {totalPrice.toFixed(2)}
      </h2>
    </div>
  );
}

export default Cart;