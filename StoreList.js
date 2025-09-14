import { useEffect, useState } from "react";
import { fetchStores, rateStore } from "../services/api";
import "./StoreList.css";

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [rating, setRating] = useState({});

  useEffect(() => {
    const loadStores = async () => {
      try {
        const { data } = await fetchStores();
        setStores(data);
      } catch (err) {
        console.error("Error fetching stores", err);
      }
    };
    loadStores();
  }, []);

  const handleRate = async (storeId) => {
    try {
      await rateStore({ storeId, rating: rating[storeId] || 0 });
      alert("Rating submitted ✅");
    } catch (err) {
      alert("Failed to submit rating");
    }
  };

  return (
    <div className="storelist-container">
      <h1 className="storelist-title">Available Stores</h1>
      <div className="store-grid">
        {stores.map((store) => (
          <div className="store-card" key={store.id}>
            <h2>{store.name}</h2>
            <p>{store.address}</p>
            <span>⭐ {Number(store.rating).toFixed(1)}</span>
            <div className="rate-box">
              <input
                type="number"
                min="1"
                max="5"
                placeholder="Rate (1-5)"
                value={rating[store.id] || ""}
                onChange={(e) =>
                  setRating({ ...rating, [store.id]: e.target.value })
                }
              />
              <button onClick={() => handleRate(store.id)}>Submit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
