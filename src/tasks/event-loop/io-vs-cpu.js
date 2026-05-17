const fs = require('fs');
const path = require('path');
const tempDir = path.join(__dirname, 'temp-files');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir);
}
for (let i = 0; i < 10; i++) {
  const buffer = Buffer.alloc(1024, `File ${i + 1}: ${Math.random().toString(36).substring(7)}\n`);
  fs.writeFileSync(path.join(tempDir, `file${i + 1}.txt`), buffer);
}

console.log('\n--- I/O-bound test ---');

const files = [];
for (let i = 0; i < 10; i++) {
  files.push(path.join(tempDir, `file${i + 1}.txt`));
}
console.time('I/O-bound task (parallel read)');
Promise.all(files.map(file => fs.promises.readFile(file, 'utf8')))
  .then(results => {
    console.timeEnd('I/O-bound task (parallel read)');
    console.log(`Прочитано ${results.length} файлов`);
  })
  .catch(err => console.error('Ошибка чтения:', err));

console.log('\n--- CPU-bound test ---');
console.time('setTimeout delay');

setTimeout(() => {
  console.timeEnd('setTimeout delay');
  console.log('setTimeout сработал (должен через ~100 мс, но CPU-bound задержит)');
}, 100);
console.time('CPU-bound task');

let cpuSum = 0;
for (let i = 1; i <= 1_000_000_000; i++) {
  cpuSum += i;
}

console.timeEnd('CPU-bound task');
console.log('CPU sum result:', cpuSum);