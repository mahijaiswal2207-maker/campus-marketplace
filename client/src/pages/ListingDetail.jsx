import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    api.get(`/listings/${id}`)
      .then((res) => setListing(res.data))
      .catch(() => toast.error('Listing not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const isOwner = user && listing && user.id === listing.seller._id;

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    setDeleting(true);
    try {
      await api.delete(`/listings/${id}`);
      toast.success('Listing deleted');
      navigate('/my-listings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleSold = async () => {
    setToggling(true);
    try {
      const { data } = await api.patch(`/listings/${id}/toggle-sold`);
      setListing(data);
      toast.success(data.isSold ? 'Marked as sold' : 'Marked as available');
    } catch {
      toast.error('Could not update status');
    } finally {
      setToggling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-3">😕</p>
        <p className="text-lg font-medium">Listing not found</p>
        <Link to="/" className="text-indigo-600 text-sm mt-2 inline-block hover:underline">
          ← Back to browse
        </Link>
      </div>
    );
  }

  const { title, price, category, description, images, isSold, seller, college, createdAt } = listing;

  const whatsappLink = seller.whatsapp
    ? `https://wa.me/91${seller.whatsapp.replace(/\D/g, '')}?text=Hi! I'm interested in your listing "${title}" on CampusBazaar.`
    : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <Link to="/" className="text-sm text-gray-500 hover:text-gray-800 mb-4 inline-block">
        ← Back to listings
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="relative aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden">
            {images?.length > 0 ? (
              <img
                src={images[activeImg]?.url}
                alt={title}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300 text-7xl">
                📦
              </div>
            )}
            {isSold && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-red-500 text-white font-bold text-xl px-6 py-2 rounded-full rotate-[-8deg]">
                  SOLD
                </span>
              </div>
            )}
          </div>

          {images?.length > 1 && (
            <div className="flex gap-2 mt-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImg(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    idx === activeImg ? 'border-indigo-500' : 'border-transparent'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-xl font-bold text-gray-900 leading-tight">{title}</h1>
              <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-medium shrink-0">
                {category}
              </span>
            </div>
            <p className="text-3xl font-bold text-indigo-600 mt-2">
              ₹{price.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Listed {new Date(createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              {college && ` · ${college}`}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-1">Description</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap">{description}</p>
          </div>

          {/* Seller Contact */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Seller Info</h2>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                {seller.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{seller.name}</p>
                {seller.college && <p className="text-xs text-gray-500">{seller.college}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <span>💬</span> WhatsApp Seller
                </a>
              )}
              {seller.phone && (
                <a
                  href={`tel:${seller.phone}`}
                  className="flex items-center gap-2 btn-secondary text-sm"
                >
                  <span>📞</span> {seller.phone}
                </a>
              )}
              {seller.email && (
                <a
                  href={`mailto:${seller.email}?subject=Interested in: ${title}`}
                  className="flex items-center gap-2 btn-secondary text-sm"
                >
                  <span>✉️</span> {seller.email}
                </a>
              )}
            </div>
          </div>

          {/* Owner actions */}
          {isOwner && (
            <div className="flex gap-3 pt-1">
              <Link
                to={`/edit/${id}`}
                className="btn-secondary flex-1 text-center text-sm"
              >
                ✏️ Edit
              </Link>
              <button
                onClick={handleToggleSold}
                disabled={toggling}
                className={`flex-1 text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                  isSold
                    ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                    : 'bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100'
                }`}
              >
                {toggling ? '...' : isSold ? '✅ Mark Available' : '🔴 Mark Sold'}
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-3 py-2 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
              >
                {deleting ? '...' : '🗑️'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
