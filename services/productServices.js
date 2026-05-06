import products from "../models/productModel.js";

// create
export const createProductService = (name, price) => {
  if (!name || !price) {
    throw new Error("Name and Price are required");
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(newProduct);
  return newProduct;
};

// get by id
export const getProductByIdService = (id) => {
  const product = product.find((p) => p.id === id);

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

// get all
export const getAllProductService = () => {
    return products;
};

// update
export const updateProductService = (id, name, price) => {
    const product = products.find(p => p.id === id);

    if (!product) {
        throw new Error("Product not found");
        
    }

    if (name) product.name = name;
    if (price) product.price = price;

    return product;
};

// delete
export const deleteProductService = (id) => {
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        throw new Error("Product not found");
    }

    products.slice(index, 1);
};
