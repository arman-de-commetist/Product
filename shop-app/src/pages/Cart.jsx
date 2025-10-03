import { useStore } from "../store";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useStore();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0)
    return (
      <div style={{ padding: "20px" }}>
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛍️ Your Cart</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {cart.map((item) => (
          <li
            key={item.idCategory}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
              gap: "15px",
              borderBottom: "1px solid #ddd",
              paddingBottom: "10px",
            }}
          >
            <img
              src={item.strCategoryThumb}
              alt={item.strCategory}
              width="70"
              height="70"
              style={{ borderRadius: "8px", objectFit: "cover" }}
            />
            <div style={{ flex: 1 }}>
              <strong>{item.strCategory}</strong>
              <p style={{ margin: 0 }}>${item.price}</p>
            </div>
            <button
              onClick={() => removeFromCart(item.idCategory)}
              style={{
                background: "#e76f51",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <h3>Total: ${total}</h3>
      <button
        onClick={clearCart}
        style={{
          background: "#2a9d8f",
          color: "white",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Clear Cart
      </button>
    </div>
  );
}
