# Задание 1.1 - Порядок выполнения Event Loop
---
## Предсказанный порядок
1. "1: sync start"
2. "12: sync end"
3. "6: nextTick"
4. "4: promise.then 1"
5. "5: promise.then 2"
6. "2: setTimeout 0"
7. "3: setImmediate"
8. "7: readFile callback"
9. "11: inner nextTick"
10. "10: inner promise"
11. "9: inner setImmediate"
12. "8: inner setTimeout 0"
---
## Реальный порядок
Результат запуска `node task1-order-prediction.js`:
1. "1: sync start"
2. "12: sync end"
3. "6: nextTick"
4. "4: promise.then 1"
5. "5: promise.then 2"
6. "2: setTimeout 0"
7. "3: setImmediate"
8. "7: readFile callback"
9. "11: inner nextTick"
10. "10: inner promise"
11. "9: inner setImmediate"
12. "8: inner setTimeout 0"
---
## Объяснение
1. Первыми ыполняются `console.log` в начале и в конце скрипта.
2. **Microtasks** (process.nextTick, Promise.then) обрабатываются уже после синхронного кода.
 1) `process.nextTick` имеет высший приоритет, поэтому `"6: nextTick"` выводится раньше, чем `"4: promise.then 1"`.
 2) Promise: после `"4: promise.then 1"` сразу ставится в очередь `"5: promise.then 2"`.
3. **Macrotasks**:
 1) Обычно `setImmediate` срабатывает после фазы poll, а `setTimeout` ждёт фазу таймеров, поэтому порядок `"2"` и `"3"` может меняться.
 2) После завершения чтения файла (`fs.readFile`) колбэк выполняется в фазе poll ( офк когда данные готовы). Внутри колбэка:
     - Сначала исполняются все microtasks: `"11: inner nextTick"` и `"10: inner promise"`.
     - Затем Event Loop переходит в check и выполняет `setImmediate` → `"9: inner setImmediate"`.
     - В следующем цикле обрабатываются таймеры: `"8: inner setTimeout 0"`.
4. `process.nextTick` добавляет callback в специальную очередь nextTick, которая разбирается **до** очереди Promise (microtasks queue). По этому гарантируется приоритет nextTick над Promise.then?.
5. После выполнения колбэка readFile, Event Loop переходит к фазе check, где выполняются `setImmediate`. `setTimeout` будет обработан только в фазе таймеров.
