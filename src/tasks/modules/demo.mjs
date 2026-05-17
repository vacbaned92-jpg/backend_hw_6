import { add } from './math.mjs';
console.log('add(2, 3) =', add(2, 3));
/*
  Вопрос: Можно ли в .mjs файле использовать require?
  Ответ: Нет. В ES-модулях нет глобального require
  Для загрузки CommonJS модулей можно использовать import() или createRequire из модуля 'module',
  но прямой вызов require() покажет ошибку "ReferenceError: require is not defined".

  Вопрос: Что такое "type": "module" в package.json и как он влияет на расширения файлов?
  Ответ: "type": "module" говорит Node.js, что все js файлы в проекте должны обрабатываться
  как ES модули.
  Расширения .mjs и .cjs всегда однозначно определяют модульную систему, независимо от package.json
*/