const math = require('./math.cjs');
console.log('add(2, 3) =', math.add(2, 3));
/*
  Вопрос: Можно ли в .cjs файле использовать import?
  Ответ: Нет. CommonJS файлы по умолчанию не поддерживают синтаксис ES модулей.
  Node.js интерпретирует .cjs как CommonJS - даже если в package.json стоит "type": "module".
  Чтобы можно было использовать import, файл должен быть .mjs или находиться в проекте с "type": "module"
  и иметь расширение .js. Без этого вылезет ошибка "SyntaxError: Cannot use import statement outside a module"
*/