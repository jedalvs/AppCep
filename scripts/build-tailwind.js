const fs = require('fs');
const postcss = require('postcss');
const tailwind = require('@tailwindcss/postcss');
const autoprefixer = require('autoprefixer');

(async () => {
  try {
    const inputPath = 'assets/css/main.css';
    const input = fs.readFileSync(inputPath, 'utf8');
    const result = await postcss([tailwind, autoprefixer]).process(input, { from: inputPath });
    fs.writeFileSync('test-tailwind.css', result.css, 'utf8');
    console.log('Arquivo test-tailwind.css criado com sucesso. Tamanho:', result.css.length);
  } catch (err) {
    console.error('Erro ao gerar CSS de teste:', err);
    process.exit(1);
  }
})();