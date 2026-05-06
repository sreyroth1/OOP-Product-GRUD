import {
   createProductService,
   getAllProductService,
   getProductByIdService,
   updateProductService,
   deleteProductService
} from "../services/productServices.js"

// create
export const createProduct = (req, res) => {
  try {
    const {name, price} = req.body;

    const product = createProductService(name, price);

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({message: error.message});
  }
};

// get by id
export const getProductById = (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const product = getProductByIdService(id);

    res.json(product);
  } catch (error) {
    res.status(404).json({message: error.message});
    
  }
};

// get all product
export const getAllProduct = (req, res) => {
  const products = getAllProductService();
  res.json(products);
};

// update'
export const updateProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const {name, price} = req.body;

    const product = updateProductService(id, name, price);

    res.json(product);
  } catch (error) {
    res.status(404).json({message: error.message});
  }
};

// delete
export const deleteProduct = (req, res) => {
  try { 
    const id = parseInt(res.params.id);
    
    deleteProductService(id);

    res.json({message: "Delete successfully"});
  } catch (error) {
    res.json(404).json({message: error.message});
  }
};