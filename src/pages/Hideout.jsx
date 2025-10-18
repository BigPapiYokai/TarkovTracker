import { useState, useEffect } from "react";
import { hideoutItems } from "../data/items";
import ItemCard from "../components/ItemCard";

export default function Hideout() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("hideoutItems");
    setItems(saved ? JSON.parse(saved) : hideoutItems);
  }, []);

  const toggleItem = id => {
    const updated = items.map(item =>
      item.id === id ? {...item, collected: item.collected < item.needed ? item.collected+1 : 0} : item
    );
    setItems(updated);
    localStorage.setItem("hideoutItems", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen p-4 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">Hideout Items</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(item => (
          <ItemCard key={item.id} item={item} onToggle={toggleItem} />
        ))}
      </div>
    </div>
  );
}
