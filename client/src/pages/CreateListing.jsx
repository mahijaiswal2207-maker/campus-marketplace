import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import ImageUploadField from '../components/ImageUploadField';
import toast from 'react-hot-toast';
import { COLLEGES } from '../constants/colleges';

const CATEGORIES = ['Books', 'Cycles', 'Electronics', 'Furniture', 'Gadgets', 'Stationery', 'Clothing', 'Other'];

export default function CreateListing() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', college: '' });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.category) { toast.error('Please select a category'); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      files.forEach((f) => fd.append('images', f));

      const { data } = await api.post('/listings', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Listing created!');
      navigate(`/listing/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-gray-900 mb-6">Create a Listing</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        <div>
          <label className="label">Title *</label>
          <input name="title" value={form.title} onChange={handleChange}
            className="input-field" placeholder="e.g. Data Structures book by Cormen" required />
        </div>

        <div>
          <label className="label">Category *</label>
          <select name="category" value={form.category} onChange={handleChange}
            className="input-field" required>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="label">Price (₹) *</label>
          <input type="number" name="price" value={form.price} onChange={handleChange}
            className="input-field" placeholder="500" min="0" required />
        </div>

        <div>
          <label className="label">Description *</label>
          <textarea name="description" value={form.description} onChange={handleChange}
            className="input-field min-h-[100px] resize-y"
            placeholder="Condition, edition, any wear & tear details..." required />
        </div>

        <div>
          <label className="label">College (optional)</label>
          <select name="college" value={form.college} onChange={handleChange}
            className="input-field">
            <option value="">Select a college</option>
            {COLLEGES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="label">Photos (up to 3)</label>
          <ImageUploadField files={files} onChange={setFiles} max={3} />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Uploading...' : 'Post Listing'}
        </button>
      </form>
    </div>
  );
}
