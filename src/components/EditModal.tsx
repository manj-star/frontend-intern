import { useState, useEffect } from "react";
import { Country, Tax } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
  data: Tax | null;
  onSave: (form: { name: string; country: string }) => void;
  countries: Country[];
}

export default function EditModal({
  open,
  onClose,
  data,
  onSave,
  countries,
}: Props) {
  const [form, setForm] = useState({ name: "", country: "" });

  useEffect(() => {
    if (data) {
      setForm({ name: data.name, country: data.country });
    }
  }, [data]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-5 w-80 rounded">
        <h2 className="font-bold mb-3">Edit Tax</h2>

        <input
          className="border w-full p-2 mb-3"
          placeholder="Tax name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <select
          className="border w-full p-2 mb-3"
          value={form.country}
          onChange={(e) => setForm({ ...form, country: e.target.value })}
        >
          {countries.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-2">
          <button className="px-3 py-1 bg-gray-300" onClick={onClose}>
            Cancel
          </button>
          <button
            className="px-3 py-1 bg-blue-500 text-white"
            onClick={() => onSave(form)}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
