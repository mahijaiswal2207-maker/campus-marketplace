import { useState } from 'react';

export default function ImageUploadField({ files, onChange, max = 3 }) {
  const [previews, setPreviews] = useState([]);

  const handleSelect = (e) => {
    const selected = Array.from(e.target.files);
    const combined = [...files, ...selected].slice(0, max);
    onChange(combined);

    const readers = combined.map(
      (f) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(f);
        })
    );
    Promise.all(readers).then(setPreviews);
  };

  const remove = (idx) => {
    const updated = files.filter((_, i) => i !== idx);
    onChange(updated);
    setPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="flex gap-3 flex-wrap">
        {previews.map((src, idx) => (
          <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
            <img src={src} alt="" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => remove(idx)}
              className="absolute top-0.5 right-0.5 bg-black/60 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-black"
            >
              ×
            </button>
          </div>
        ))}

        {files.length < max && (
          <label className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-400 transition-colors text-gray-400 hover:text-indigo-500">
            <span className="text-2xl">+</span>
            <span className="text-xs mt-0.5">Add photo</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleSelect}
            />
          </label>
        )}
      </div>
      <p className="text-xs text-gray-400 mt-1.5">Up to {max} images, max 5MB each</p>
    </div>
  );
}
