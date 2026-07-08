const router = require('express').Router();
const {
  createListing,
  getListings,
  getListing,
  updateListing,
  deleteListing,
  getMyListings,
  toggleSold,
} = require('../controllers/listingController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getListings);
router.get('/my', auth, getMyListings);
router.get('/:id', getListing);
router.post('/', auth, upload.array('images', 3), createListing);
router.put('/:id', auth, upload.array('images', 3), updateListing);
router.delete('/:id', auth, deleteListing);
router.patch('/:id/toggle-sold', auth, toggleSold);

module.exports = router;
