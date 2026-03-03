
const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
    try {
        const { name, desc, price, category, unit} = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : null;
        const products = await Product.create({
            name,
            desc,
            price,
            category,
            unit,
            image
        });
        res.status(201).json({
            success: true,
            message: "Product created successfully",
            products
        });
    }catch (error) {
        console.error("Error creating product", error);
        res.status(500).json({
            success: false,
            message: "Error creating product",
            error: error.message
        });
    }
}
exports.getProducts = async (req, res) => {
    try {
        const newProducts = await Product.find();
         return res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            products: newProducts
        });
    }catch (error) {
        console.error("Error fetching products", error);
        res.status(500).json({
            success: false,
            message: "Error fetching products",
            error: error.message
        });
    }
}