import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function MyListings() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/listings/my')
      .then((res) => setListings(res.data))
      .catch(() => toast.error('Failed to load listings'))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleSold = async (id, current) => {
    try {
      const { data } = await api.patch(`/listings/${id}/toggle-sold`);
      setListings((prev) => prev.map((l) => (l._id === id ? data : l)));
      toast.success(data.isSold ? 'Marked as sold' : 'Marked as available');
    } catch {
      toast.error('Could not update status');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this listing?')) return;
    try {
      await api.delete(`/listings/${id}`);
      setListings((prev) => prev.filter((l) => l._id !== id));
      toast.success('Listing deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Listings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Hey {user?.name} · {listings.length} listing{listings.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/create" className="btn-primary text-sm">+ New Listing</Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 animate-pulse flex gap-4">
              <div className="w-20 h-20 bg-gray-200 rounded-lg shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-3">📭</p>
          <p className="text-lg font-medium">No listings yet</p>
          <Link to="/create" className="text-indigo-600 text-sm mt-2 inline-block hover:underline">
            Create your first listing →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {listings.map((listing) => (
            <div key={listing._id}
              className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4 items-center hover:shadow-sm transition-shadow">
              {/* Thumbnail */}
              <Link to={`/listing/${listing._id}`} className="shrink-0">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                  {listing.images?.[0]?.url ? (
                    <img src={listing.images[0].url} alt={listing.title}
                      className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl text-gray-300">📦</div>
                  )}
                </div>
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link to={`/listing/${listing._id}`}>
                  <h3 className="font-semibold text-gray-900 text-sm truncate hover:text-indigo-600">
                    {listing.title}
                  </h3>
                </Link>
                <p className="text-indigo-600 font-bold text-sm mt-0.5">
                  ₹{listing.price.toLocaleString('en-IN')}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-400">{listing.category}</span>
                  {listing.isSold && (
                    <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-medium">
                      SOLD
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleSold(listing._id, listing.isSold)}
                  title={listing.isSold ? 'Mark as available' : 'Mark as sold'}
                  className={`text-xs px-2 py-1 rounded-lg border transition-colors ${
                    listing.isSold
                      ? 'border-green-200 text-green-600 hover:bg-green-50'
                      : 'border-orange-200 text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {listing.isSold ? '✅' : '🔴'}
                </button>
                <Link
                  to={`/edit/${listing._id}`}
                  className="text-xs px-2 py-1 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  ✏️
                </Link>
                <button
                  onClick={() => handleDelete(listing._id)}
                  className="text-xs px-2 py-1 rounded-lg border border-red-100 text-red-500 hover:bg-red-50 transition-colors"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
