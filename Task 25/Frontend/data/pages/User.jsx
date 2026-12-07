import { useEffect, useState } from "react";
import { getItems } from "../Services/api";

export default function User() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getItems().then(setItems);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0b12] p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Available Items</h1>
        <p className="text-white/40 mt-1">Browse everything currently listed</p>
      </div>

      {items.length === 0 ? (
        <p className="text-white/40">No items yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="group bg-[#14141f] border border-white/10 rounded-2xl overflow-hidden hover:border-violet-500/50 transition-colors"
            >
              <div className="overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h2 className="text-lg font-bold text-white">{item.title}</h2>
                <p className="text-sm text-white/40 mt-1 line-clamp-2">{item.description}</p>
                <p className="text-violet-400 font-semibold mt-3">₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}