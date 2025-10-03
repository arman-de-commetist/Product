import { useEffect, useState } from "react";
import { useStore } from "../store";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart, cart, removeFromCart } = useStore();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
        const data = await res.json();

        const withPrices = (data.categories || []).map((item, i) => ({
          ...item,
          price: i % 2 === 0 ? 20 : 10, // чередуем 20$ и 10$
        }));

        setProducts(withPrices);
      } catch (err) {
        console.error("Ошибка загрузки продуктов:", err);
      }
    };

    fetchProducts();
  }, []);

  if (!Array.isArray(products)) {
    return <p>Загрузка...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((item) => {
          const inCart = cart.some((p) => p.idCategory === item.idCategory);
          return (
            <div
              key={item.idCategory}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "10px",
                textAlign: "center",
                background: "#fff",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={item.strCategoryThumb}
                alt={item.strCategory}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3 style={{ margin: "10px 0 5px" }}>{item.strCategory}</h3>
              <p style={{ fontSize: "14px", color: "#555" }}>
                {item.strCategoryDescription.slice(0, 60)}...
              </p>
              <p
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  color: "#2a9d8f",
                  marginTop: "8px",
                }}
              >
                ${item.price}
              </p>
              <button
                onClick={() =>
                  inCart ? removeFromCart(item.idCategory) : addToCart(item)
                }
                style={{
                  marginTop: "10px",
                  padding: "8px 14px",
                  background: inCart ? "#e76f51" : "#2a9d8f",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                {inCart ? "Remove from Cart" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}


