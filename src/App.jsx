import { useEffect, useState } from "react";

function App() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/menu")
      .then((res) => res.json())
      .then((data) => setMenu(data))
      .catch((err) => console.error("Failed to fetch menu:", err));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Restaurant Menu</h1>
      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            {item.name} - ${item.price} ({item.available ? "Available" : "Sold out"})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;