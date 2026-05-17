// Хранилища в памяти
const categories = [
  { id: 1, name: 'TV', description: 'Телевизоры' },
  { id: 2, name: 'Phones', description: 'Смартфоны' },
];
const products = [
  { id: 1, name: 'Samsung TV', price: 1299, categoryId: 1, inStock: true, createdAt: new Date().toISOString() },
  { id: 2, name: 'iPhone 15', price: 999, categoryId: 2, inStock: true, createdAt: new Date().toISOString() },
];
const users = [
  { id: 1, name: 'Ivan', email: 'ivan@example.com', role: 'customer', createdAt: new Date().toISOString() },
];

let nextId = {
  category: 3,
  product: 3,
  user: 2,
};
function getNextId(entity) {
  return nextId[entity]++;
}

module.exports = {
  categories,
  products,
  users,
  getNextId,
};