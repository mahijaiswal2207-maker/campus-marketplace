const Listing = require('../models/Listing');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'campus-marketplace' },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });

exports.createListing = async (req, res) => {
  try {
    const { title, description, price, category, college } = req.body;

    if (!title || !description || !price || !category)
      return res.status(400).json({ message: 'Title, description, price and category are required' });

    const images = [];
    if (req.files?.length) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        images.push({ url: result.secure_url, public_id: result.public_id });
      }
    }

    const listing = await Listing.create({
      title, description,
      price: Number(price),
      category, images,
      seller: req.user.id,
      college,
    });

    await listing.populate('seller', 'name email phone whatsapp college');
    res.status(201).json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getListings = async (req, res) => {
  try {
    const { category, search, college, page = 1, limit = 12 } = req.query;
    const filter = {};

    if (category && category !== 'All') filter.category = category;
    if (search?.trim()) filter.$text = { $search: search.trim() };
    if (college?.trim()) filter.college = new RegExp(`^${escapeRegex(college.trim())}$`, 'i');

    const skip = (Number(page) - 1) * Number(limit);

    const [listings, total] = await Promise.all([
      Listing.find(filter)
        .populate('seller', 'name email phone whatsapp college')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Listing.countDocuments(filter),
    ]);

    res.json({
      listings,
      total,
      pages: Math.ceil(total / Number(limit)),
      page: Number(page),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('seller', 'name email phone whatsapp college');
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (listing.seller.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    const { title, description, price, category, college, keepImages } = req.body;

    // Upload new images
    const newImages = [];
    if (req.files?.length) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        newImages.push({ url: result.secure_url, public_id: result.public_id });
      }
    }

    // Determine which existing images to keep, delete the rest from Cloudinary
    let keptImages = listing.images;
    if (keepImages !== undefined) {
      const keepArr = Array.isArray(keepImages) ? keepImages : [keepImages];
      const toRemove = listing.images.filter((img) => !keepArr.includes(img.public_id));
      await Promise.all(toRemove.map((img) => cloudinary.uploader.destroy(img.public_id)));
      keptImages = listing.images.filter((img) => keepArr.includes(img.public_id));
    }

    const updated = await Listing.findByIdAndUpdate(
      req.params.id,
      {
        title: title ?? listing.title,
        description: description ?? listing.description,
        price: price != null ? Number(price) : listing.price,
        category: category ?? listing.category,
        college: college ?? listing.college,
        images: [...keptImages, ...newImages],
      },
      { new: true, runValidators: true }
    ).populate('seller', 'name email phone whatsapp college');

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (listing.seller.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    await Promise.all(listing.images.map((img) => cloudinary.uploader.destroy(img.public_id)));
    await listing.deleteOne();

    res.json({ message: 'Listing deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ seller: req.user.id })
      .populate('seller', 'name email phone whatsapp college')
      .sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleSold = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    if (listing.seller.toString() !== req.user.id)
      return res.status(403).json({ message: 'Not authorized' });

    listing.isSold = !listing.isSold;
    await listing.save();
    await listing.populate('seller', 'name email phone whatsapp college');
    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
