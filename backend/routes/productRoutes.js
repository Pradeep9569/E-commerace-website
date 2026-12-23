
const express = require("express");
const { protect } = require("../middleware/authMiddleware.js");
const { admin } = require("../middleware/adminMiddleware.js");

const {getProducts , createProduct , getProductById , updateProduct  , deleteProduct } = require("../controller/productController");

const multer = require('multer');
const upload = multer({dest :'uploads'});

const router = express.Router();

router.route('/').get(getProducts).post(protect , admin , upload.single('image') , createProduct);

router.route('/:id').get(getProductById).put(protect , admin , updateProduct).delete(protect , admin ,upload.single('image') ,  deleteProduct);


module.exports = router;
