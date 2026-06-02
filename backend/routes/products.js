const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    // Check MIME type
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, GIF, and WEBP images are allowed'));
    }
  }
});

// @route   POST /api/products/init/sample-products
// @desc    Initialize sample products with uploads images (Development only)
// @access  Public
router.post('/init/sample-products', async (req, res) => {
  try {
    // Clear existing products
    await Product.deleteMany({});

    const sampleImages = [
      'download.jfif',
      'download (1).jfif',
      'download (2).jfif',
      'download (3).jfif',
      'download (4).jfif',
      'download (5).jfif'
    ];

    const sampleProducts = [
      {
        name: 'Gold Engagement Ring',
        description: 'Stunning gold engagement ring with diamond center stone',
        price: 2499,
        category: 'rings',
        metal: 'gold',
        stock: 5,
        featured: true,
        image: `/uploads/${sampleImages[0]}`
      },
      {
        name: 'Silver Pendant Necklace',
        description: 'Elegant silver pendant necklace perfect for any occasion',
        price: 899,
        category: 'necklaces',
        metal: 'silver',
        stock: 8,
        featured: true,
        image: `/uploads/${sampleImages[1]}`
      },
      {
        name: 'Diamond Stud Earrings',
        description: 'Classic diamond stud earrings in white gold setting',
        price: 1899,
        category: 'earrings',
        metal: 'gold',
        stock: 10,
        featured: true,
        image: `/uploads/${sampleImages[2]}`
      },
      {
        name: 'Rose Gold Bracelet',
        description: 'Beautiful rose gold bracelet with gemstone accents',
        price: 1299,
        category: 'bracelets',
        metal: 'rose-gold',
        stock: 6,
        featured: false,
        image: `/uploads/${sampleImages[3]}`
      },
      {
        name: 'Luxury Platinum Watch',
        description: 'Sophisticated platinum watch with leather strap',
        price: 4999,
        category: 'watches',
        metal: 'platinum',
        stock: 3,
        featured: true,
        image: `/uploads/${sampleImages[4]}`
      },
      {
        name: 'Sterling Silver Ring',
        description: 'Modern sterling silver ring with sleek design',
        price: 599,
        category: 'rings',
        metal: 'silver',
        stock: 12,
        featured: false,
        image: `/uploads/${sampleImages[5]}`
      }
    ];

    const createdProducts = await Product.insertMany(sampleProducts);
    res.status(201).json({
      message: 'Sample products created successfully',
      count: createdProducts.length,
      products: createdProducts
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/products
// @desc    Get all products
router.get('/', async (req, res) => {
  try {
    const { category, featured, search } = req.query;
    let query = {};

    if (category) query.category = category;
    if (featured) query.featured = featured === 'true';
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/products
// @desc    Create a product (Admin only)
router.post('/', protect, admin, upload.single('image'), async (req, res) => {
  try {
    console.log('📦 Creating product...');
    console.log('Request body:', req.body);
    console.log('File uploaded:', req.file?.filename || 'No file');
    
    const { name, description, price, category, metal, stock, featured } = req.body;
    
    // Validation
    if (!name || !description || !price || !category) {
      return res.status(400).json({ 
        message: 'Please provide all required fields: name, description, price, category' 
      });
    }
    
    const product = new Product({
      name,
      description,
      price: parseFloat(price),
      category,
      metal,
      stock: parseFloat(stock) || 0,
      featured: featured === 'true' || featured === true,
      image: req.file ? `/uploads/${req.file.filename}` : ''
    });

    const createdProduct = await product.save();
    console.log('✅ Product created:', createdProduct._id);
    res.status(201).json(createdProduct);
  } catch (error) {
    console.error('❌ Product creation error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: process.env.NODE_ENV === 'development' ? error.message : undefined 
    });
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product (Admin only)
router.put('/:id', protect, admin, upload.single('image'), async (req, res) => {
  try {
    console.log('📝 Updating product:', req.params.id);
    console.log('Request body:', req.body);
    
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { name, description, price, category, metal, stock, featured } = req.body;
    
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price ? parseFloat(price) : product.price;
    product.category = category || product.category;
    product.metal = metal || product.metal;
    product.stock = stock !== undefined ? parseFloat(stock) : product.stock;
    product.featured = featured === 'true' || featured === true ? true : (featured === 'false' ? false : product.featured);
    
    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    }

    const updatedProduct = await product.save();
    console.log('✅ Product updated:', product._id);
    res.json(updatedProduct);
  } catch (error) {
    console.error('❌ Product update error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: process.env.NODE_ENV === 'development' ? error.message : undefined 
    });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product (Admin only)
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;