export function priceError({ min, max }) {
  for (const value of [min, max]) {
    if (value && !/^\d+([.,]\d{1,2})?$/.test(value)) return 'Введите неотрицательную цену';
  }
  if (min && max && amount(min) > amount(max)) return 'Цена «от» больше цены «до»';
  return '';
}

export const amount = value => Number(value.replace(',', '.'));
