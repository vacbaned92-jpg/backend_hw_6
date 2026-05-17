const fastify = require('fastify')({ logger: false });
const PORT = 3000;

// Подключаем данные и схемы
const { categories, products, users, getNextId } = require('./data');
const { categoryBody, productBody, userBody } = require('./schemas');

// ==================== КАТЕГОРИИ ====================
// GET все категории
fastify.get('/api/categories', async (request, reply) => {
  return categories;
});

// GET одна категория
fastify.get('/api/categories/:id', async (request, reply) => {
  const id = parseInt(request.params.id);
  const category = categories.find(c => c.id === id);
  if (!category) {
    return reply.code(404).send({ error: 'Category not found' });
  }
  return category;
});

// POST создать категорию
fastify.post('/api/categories', { schema: { body: categoryBody } }, async (request, reply) => {
  const { name, description } = request.body;
  const newCategory = {
    id: getNextId('category'),
    name,
    description: description || '',
  };
  categories.push(newCategory);
  return reply.code(201).send(newCategory);
});

// PUT обновить категорию
fastify.put('/api/categories/:id', { schema: { body: categoryBody } }, async (request, reply) => {
  const id = parseInt(request.params.id);
  const category = categories.find(c => c.id === id);
  if (!category) {
    return reply.code(404).send({ error: 'Category not found' });
  }
  const { name, description } = request.body;
  category.name = name;
  category.description = description || category.description;
  return category;
});

// DELETE удалить категорию
fastify.delete('/api/categories/:id', async (request, reply) => {
  const id = parseInt(request.params.id);
  const categoryIndex = categories.findIndex(c => c.id === id);
  if (categoryIndex === -1) {
    return reply.code(404).send({ error: 'Category not found' });
  }
  // Проверка: есть ли товары в этой категории
  const hasProducts = products.some(p => p.categoryId === id);
  if (hasProducts) {
    return reply.code(400).send({ error: 'Category has products' });
  }
  categories.splice(categoryIndex, 1);
  return { success: true };
});

// ==================== ТОВАРЫ ====================
// GET все товары (с фильтрацией по query)
fastify.get('/api/products', async (request, reply) => {
  let result = [...products];
  const { categoryId, inStock } = request.query;

  if (categoryId) {
    const catId = parseInt(categoryId);
    result = result.filter(p => p.categoryId === catId);
  }
  if (inStock !== undefined) {
    const stock = inStock === 'true';
    result = result.filter(p => p.inStock === stock);
  }
  return result;
});

// GET один товар
fastify.get('/api/products/:id', async (request, reply) => {
  const id = parseInt(request.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return reply.code(404).send({ error: 'Product not found' });
  }
  return product;
});

// POST создать товар
fastify.post('/api/products', { schema: { body: productBody } }, async (request, reply) => {
  const { name, price, categoryId, inStock } = request.body;
  // Проверка существования категории
  if (!categories.some(c => c.id === categoryId)) {
    return reply.code(400).send({ error: 'Category not found' });
  }
  const newProduct = {
    id: getNextId('product'),
    name,
    price,
    categoryId,
    inStock: inStock !== undefined ? inStock : true,
    createdAt: new Date().toISOString(),
  };
  products.push(newProduct);
  return reply.code(201).send(newProduct);
});

// PUT обновить товар
fastify.put('/api/products/:id', { schema: { body: productBody } }, async (request, reply) => {
  const id = parseInt(request.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return reply.code(404).send({ error: 'Product not found' });
  }
  const { name, price, categoryId, inStock } = request.body;
  // Проверка существования новой категории
  if (!categories.some(c => c.id === categoryId)) {
    return reply.code(400).send({ error: 'Category not found' });
  }
  product.name = name;
  product.price = price;
  product.categoryId = categoryId;
  product.inStock = inStock !== undefined ? inStock : product.inStock;
  return product;
});

// DELETE удалить товар
fastify.delete('/api/products/:id', async (request, reply) => {
  const id = parseInt(request.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex === -1) {
    return reply.code(404).send({ error: 'Product not found' });
  }
  products.splice(productIndex, 1);
  return { success: true };
});

// ==================== ПОЛЬЗОВАТЕЛИ ====================
// GET все пользователи (фильтрация по роли)
fastify.get('/api/users', async (request, reply) => {
  let result = [...users];
  const { role } = request.query;
  if (role) {
    result = result.filter(u => u.role === role);
  }
  return result;
});

// GET один пользователь
fastify.get('/api/users/:id', async (request, reply) => {
  const id = parseInt(request.params.id);
  const user = users.find(u => u.id === id);
  if (!user) {
    return reply.code(404).send({ error: 'User not found' });
  }
  return user;
});

// POST создать пользователя
fastify.post('/api/users', { schema: { body: userBody } }, async (request, reply) => {
  const { name, email, role } = request.body;
  // Проверка уникальности email
  if (users.some(u => u.email === email)) {
    return reply.code(409).send({ error: 'Email already exists' });
  }
  const newUser = {
    id: getNextId('user'),
    name,
    email,
    role: role || 'customer',
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  return reply.code(201).send(newUser);
});

// PUT обновить пользователя
fastify.put('/api/users/:id', { schema: { body: userBody } }, async (request, reply) => {
  const id = parseInt(request.params.id);
  const user = users.find(u => u.id === id);
  if (!user) {
    return reply.code(404).send({ error: 'User not found' });
  }
  const { name, email, role } = request.body;
  // Проверка уникальности email (кроме себя)
  const existing = users.find(u => u.email === email && u.id !== id);
  if (existing) {
    return reply.code(409).send({ error: 'Email already exists' });
  }
  user.name = name;
  user.email = email;
  user.role = role || user.role;
  return user;
});

// DELETE удалить пользователя
fastify.delete('/api/users/:id', async (request, reply) => {
  const id = parseInt(request.params.id);
  const userIndex = users.findIndex(u => u.id === id);
  if (userIndex === -1) {
    return reply.code(404).send({ error: 'User not found' });
  }
  users.splice(userIndex, 1);
  return { success: true };
});

// ==================== ЗАПУСК ====================
const start = async () => {
  try {
    await fastify.listen({ port: PORT });
    console.log(`CRUD server running at http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

// Graceful shutdown
['SIGINT', 'SIGTERM'].forEach(signal => {
  process.on(signal, async () => {
    console.log(`\nReceived ${signal}, closing server...`);
    await fastify.close();
    console.log('Server closed');
    process.exit(0);
  });
});

start();