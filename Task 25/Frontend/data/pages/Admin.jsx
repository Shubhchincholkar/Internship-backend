import { useState } from "react";
import { addItem } from "../Services/api";

export default function Admin() {
  const [form, setForm] = useState({ title: "", description: "", price: "", imageUrl: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addItem(form);
    setForm({ title: "", description: "", price: "", imageUrl: "" });
    alert("Item added!");
  };

  return (
    <div className="min-h-screen bg-[#0b0b12] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl p-8 flex flex-col gap-5 bg-[#14141f] border border-white/10 shadow-2xl shadow-black/50"
      >
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Add New Item</h1>
          <p className="text-sm text-white/40 mt-1">Fill in the details below</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider text-white/40 font-medium">Title</label>
          <input
            name="title"
            placeholder="e.g. React Basics Course"
            value={form.title}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg px-3 py-2.5 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider text-white/40 font-medium">Description</label>
          <textarea
            name="description"
            placeholder="Short description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg px-3 py-2.5 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 resize-none transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider text-white/40 font-medium">Price</label>
          <input
            name="price"
            type="number"
            placeholder="0"
            value={form.price}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg px-3 py-2.5 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs uppercase tracking-wider text-white/40 font-medium">Image URL</label>
          <input
            name="imageUrl"
            placeholder="https://..."
            value={form.imageUrl}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-lg px-3 py-2.5 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
          />
        </div>

        <button
          type="submit"
          className="mt-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold py-2.5 rounded-lg transition-colors shadow-lg shadow-violet-600/30"
        >
          Add Item
        </button>
      </form>
    </div>
  );
}