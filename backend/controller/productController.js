const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');


const getProducts = async (req   , res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch(error) {
        res.status(500).json({message:'Server error'});
    }
};

const getProductById = async (req , res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(product) {
            res.json(product);
        }

        else {
            res.status(400).json({message:'Product not found'});
        }
    } catch(error) {
        res.status(500).json({message:'Server error'});
    }
};


const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        // Validate required fields
        if (!name || !description || !price || !category) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        let imageUrl = "";

        // Upload image to Cloudinary
        if (req.file) {
            const result = await cloudinary.uploader.upload(
                req.file.path,
                {
                    folder: "products"
                }
            );

            imageUrl = result.secure_url;
        }

        // Create product
        const product = new Product({
            name,
            description,
            price: Number(price),
            category,
            stock: Number(stock),
            imageUrl
        });

        const savedProduct = await product.save();

        return res.status(201).json({
            message: "Product created successfully",
            product: savedProduct
        });

    } catch (error) {
        console.error("Create Product Error:", error);

        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


const updateProduct = async(req , res) => {

    try {
        const {name , description , price , category , stock} =  req.body;

        const product = await Product.findById(req.params.id);

        if(product) {
            product.name = name || product.name ;
            product.description = description || product.description;

            product.price =  price || product.price;
            product.category = category || product.category;

            product.stock = stock || product.stock;

            if(req.file) {
                const result = await cloudinary.upload(req.file.path);

                console.log(result);
                product.imageUrl = result.secure_url;
            }

            const updatedProduct = await product.save();

            res.json(updatedProduct);
        }
        else {
            res.status(404).json({message:'Product not found'});
        }
    }

    catch(error) {
        res.status(500).json({message:'Server error'});
    }
};

const deleteProduct = async (req , res) => {
    try {
        const product = await Product.findById(req.params.id);

        if(product) {
            await product.deleteOne();
            res.json({message:'Product removed'});
        }
        else {
            res.status(404).json({message:'Product not found'});
        }
    } catch(error) {
        res.status(500).json({message:'Server error'});
    }
};

module.exports = {
    getProductById ,
    getProducts ,
    createProduct,
    updateProduct,
    deleteProduct
}




