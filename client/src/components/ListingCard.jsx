import { Link } from 'react-router-dom';

const CATEGORY_COLORS = {
  Books: 'bg-blue-100 text-blue-700',
  Cycles: 'bg-green-100 text-green-700',
  Electronics: 'bg-purple-100 text-purple-700',
  Furniture: 'bg-yellow-100 text-yellow-700',
  Gadgets: 'bg-pink-100 text-pink-700',
  Stationery: 'bg-orange-100 text-orange-700',
  Clothing: 'bg-teal-100 text-teal-700',
  Other: 'bg-gray-100 text-gray-700',
};

export default function ListingCard({ listing }) {
  const { _id, title, price, category, images, isSold, seller, createdAt } = listing;
  const imgUrl = images?.[0]?.url;
  const daysAgo = Math.floor((Date.now() - new Date(createdAt)) / 86400000);

  return (
    <Link
      to={`/listing/${_id}`}
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
    >
      <div className="relative aspect-[4/3] bg-gray-100">
        {imgUrl ? (
          <img
            src={imgUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-5xl">
            📦
          </div>
        )}
        {isSold && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full rotate-[-8deg]">
              SOLD
            </span>
          </div>
        )}
      </div>

      <div className="p-3 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 flex-1">
            {title}
          </h3>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${CATEGORY_COLORS[category] || CATEGORY_COLORS.Other}`}>
            {category}
          </span>
        </div>

        <p className="text-indigo-600 font-bold text-base">₹{price.toLocaleString('en-IN')}</p>

        <div className="flex items-center justify-between text-xs text-gray-400 mt-0.5">
          <span>{seller?.name}</span>
          <span>{daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}</span>
        </div>
      </div>
    </Link>
  );
}
