import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import ImageUploadField from '../components/ImageUploadField';
import toast from 'react-hot-toast';
import { COLLEGES } from '../constants/colleges';

const CATEGORIES = ['Books', 'Cycles', 'Electronics', 'Furniture', 'Gadgets', 'Stationery', 'Clothing', 'Other'];

export default function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', description: '', price: '', category: '', college: '' });
  const [existingImages, setExistingImages] = useState([]);
  const [keptImages, setKeptImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/listings/${id}`)
      .then(({ data }) => {
        setForm({
          title: data.title,
          description: data.description,
          price: String(data.price),
          category: data.category,
          college: data.college || '',
        });
        setExistingImages(data.images || []);
        setKeptImages((data.images || []).map((i) => i.public_id));
      })
      .catch(() => { toast.error('Listing not found'); navigate('/my-listings'); })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const toggleKeepImage = (public_id) => {
    setKeptImages((prev) =>
      prev.includes(public_id) ? prev.filter((p) => p !== public_id) : [...prev, public_id]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      keptImages.forEach((pid) => fd.append('keepImages', pid));
      newFiles.forEach((f) => fd.append('images', f));

      const { data } = await api.put(`/listings/${id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Listing updated!');
      navigate(`/listing/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <h1 className="text-xl font-bold text-gray-900 mb-6">Edit Listing</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        <div>
          <label className="label">Title *</label>
          <input name="title" value={form.title} onChange={handleChange}
            className="input-field" required />
        </div>

        <div>
          <label className="label">Category *</label>
          <select name="category" value={form.category} onChange={handleChange}
            className="input-field" required>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="label">Price (₹) *</label>
          <input type="number" name="price" value={form.price} onChange={handleChange}
            className="input-field" min="0" required />
        </div>

        <div>
          <label className="label">Description *</label>
          <textarea name="description" value={form.description} onChange={handleChange}
            className="input-field min-h-[100px] resize-y" required />
        </div>

        <div>
          <label className="label">College (optional)</label>
          <select name="college" value={form.college} onChange={handleChange}
            className="input-field">
            <option value="">Select a college</option>
            {COLLEGES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Existing images */}
        {existingImages.length > 0 && (
          <div>
            <label className="label">Current Photos (click to remove)</label>
            <div className="flex gap-3 flex-wrap">
              {existingImages.map((img) => (
                <div
                  key={img.public_id}
                  onClick={() => toggleKeepImage(img.public_id)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                    keptImages.includes(img.public_id)
                      ? 'border-indigo-500'
                      : 'border-red-300 opacity-40'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                  {!keptImages.includes(img.public_id) && (
                    <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center text-white font-bold text-lg">
                      ×
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1">Click a photo to remove it</p>
          </div>
        )}

        {/* New images */}
        <div>
          <label className="label">Add New Photos</label>
          <ImageUploadField
            files={newFiles}
            onChange={setNewFiles}
            max={Math.max(0, 3 - keptImages.length)}
          />
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate(-1)} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
