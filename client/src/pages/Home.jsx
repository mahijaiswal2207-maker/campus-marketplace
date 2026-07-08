import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import ListingCard from '../components/ListingCard';
import CategoryFilter from '../components/CategoryFilter';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [collegeOnly, setCollegeOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (category !== 'All') params.category = category;
      if (query.trim()) params.search = query.trim();
      if (collegeOnly && user?.college) params.college = user.college;

      const { data } = await api.get('/listings', { params });
      setListings(data.listings);
      setTotalPages(data.pages);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, [category, query, collegeOnly, user?.college, page]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  const handleCollegeToggle = (value) => {
    setCollegeOnly(value);
    setPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(search);
    setPage(1);
  };

  const clearSearch = () => {
    setSearch('');
    setQuery('');
    setPage(1);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Hero */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Campus Marketplace</h1>
        <p className="text-gray-500 text-sm mt-1">Buy & sell within your campus community</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search listings..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button type="submit" className="btn-primary">Search</button>
        {query && (
          <button type="button" onClick={clearSearch} className="btn-secondary">
            Clear
          </button>
        )}
      </form>

      {/* Category Filter */}
      <div className="mb-4">
        <CategoryFilter selected={category} onChange={handleCategoryChange} />
      </div>

      {/* College Filter */}
      {user?.college && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => handleCollegeToggle(false)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              !collegeOnly
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            🌐 All Colleges
          </button>
          <button
            onClick={() => handleCollegeToggle(true)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              collegeOnly
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            🎓 {user.college} only
          </button>
        </div>
      )}

      {/* Active filters summary */}
      {(query || category !== 'All' || collegeOnly) && (
        <p className="text-sm text-gray-500 mb-4">
          Showing results
          {query ? ` for "${query}"` : ''}
          {category !== 'All' ? ` in ${category}` : ''}
          {collegeOnly && user?.college ? ` from ${user.college}` : ''}
        </p>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse">
              <div className="aspect-[4/3] bg-gray-200" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-3">🏪</p>
          <p className="text-lg font-medium">No listings found</p>
          <p className="text-sm mt-1">Try a different search or category</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary px-3 py-1.5 text-sm disabled:opacity-40"
              >
                ← Prev
              </button>
              <span className="text-sm text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-secondary px-3 py-1.5 text-sm disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
