import { useState } from "react";
import { useAddDestinationMutation } from "../../../app/api";
import type { Destination } from "../types";

export default function AddDestinationForm() {
  const [addDestination] = useAddDestinationMutation();
  const [form, setForm] = useState<Destination>({
    name: "",
    city: "",
    category: "Beach",
    image: "",
    rating: 0,
    priceRange: "",
    description: "",
    bestTime: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addDestination(form);
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3>Add Destination</h3>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="city" placeholder="City" onChange={handleChange} />
      <select name="category" onChange={handleChange}>
        <option>Beach</option>
        <option>Hill Station</option>
        <option>Heritage</option>
        <option>Wildlife</option>
      </select>
      <input name="image" placeholder="Image URL" onChange={handleChange} />
      <input name="rating" type="number" step="0.1" onChange={handleChange} />
      <input name="priceRange" placeholder="Price Range" onChange={handleChange} />
      <input name="bestTime" placeholder="Best Time" onChange={handleChange} />

      <button type="submit">Add</button>
    </form>
  );
}
