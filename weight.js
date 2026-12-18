const field = document.querySelector('#kg');
const result = document.querySelector('#result');
const format = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 12 });

function convert() {
  // Приймаємо обидва десяткові роздільники.
  const value = field.value.trim().replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(value)) {
    result.textContent = 'Введіть невід’ємне число.';
    return;
  }
  // В одному кілограмі 1000 грамів.
  const grams = Number(value) * 1000;
  result.textContent = format.format(grams) + ' г';
}

field.addEventListener('input', convert);
convert();
