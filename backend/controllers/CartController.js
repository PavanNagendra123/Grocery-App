const Cart = require('../models/Cart');
const Product = require('../models/Product');
const User = require('../models/User');

exports.addToCart = async (req, res) => {
    try {
        const userId = req.userId;
        const { product, quantity } = req.body;
        if(quantity < 1) {
            return res.status(400).json({ message: 'Please add a product with quantity at least 1 ' });

        }
        const productExists = await Product.findById(product);
        if (!productExists) {
            return res.status(404).json({ message: 'Product not found' });
        }

        let cart = await Cart.findOne({ userId:userId });
        if (!cart) {
            cart = await Cart.create({ userId: userId, Items: [{product: product, quantity}] });
            return res.status(201).json({ success: true, message: 'Product added to cart', cart });
        }
        const itemIndex = cart.Items.findIndex(item => item.product.toString() === product);
        if (itemIndex > -1) {
            cart.Items[itemIndex].quantity += quantity;
        }else {
            cart.Items.push({ product: product, quantity });
        }
        await cart.save();
        res.status(200).json({ success: true, message: 'Product updated in cart', cart });
    }
    catch (error) 
    {   
        console.error('Error adding to cart:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
exports.getCartItems = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId:req.userId }).populate("userId","email").populate('Items.product');
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }
        res.status(200).json({ success: true, cart });
    } catch (error) {
        console.error('Error fetching cart items:', error);
        res.status(500).json({ message:error.message });
    }
};
exports.removeFromCart = async(req, res)=>{
    try {
        const cart = await Cart.findOneAndUpdate(
            {userId: req.userId},
            {$pull: {Items: {product: req.params.productId}}}, 
            {new:true}
        )
        res.json({
            success:true,
            message:"Product removed",
            cart
        })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
}
exports.updateQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ userId: req.userId });
    if (!cart) {
      return res.status(404).json({ msg: "Cart not found" });
    }

    if (quantity === 0) {
      cart.Items = cart.Items.filter(
        item => item.product.toString() !== productId.toString()
      );
      await cart.save();
      return res.json({ success: true, message: "Product removed", cart });
    }

    const item = cart.Items.find(
      item => item.product.toString() === productId.toString()
    );

    if (!item) {
      return res.status(404).json({ msg: "Product not in cart" });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({
      success: true,
      message: "Quantity updated",
      cart
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};