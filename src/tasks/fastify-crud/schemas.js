const categoryBody = {
  type: 'object',
  required: ['name'],
  properties: {
    name: { type: 'string', minLength: 1, maxLength: 50 },
    description: { type: 'string', maxLength: 300 },
  },
};
const productBody = {
  type: 'object',
  required: ['name', 'price', 'categoryId'],
  properties: {
    name: { type: 'string', minLength: 1, maxLength: 200 },
    price: { type: 'number', minimum: 0.01 },
    categoryId: { type: 'integer', minimum: 1 },
    inStock: { type: 'boolean' },
  },
};
const userBody = {
  type: 'object',
  required: ['name', 'email'],
  properties: {
    name: { type: 'string', minLength: 1, maxLength: 100 },
    email: { type: 'string', format: 'email' },
    role: { type: 'string', enum: ['customer', 'admin'] },
  },
};
module.exports = {
  categoryBody,
  productBody,
  userBody,
};