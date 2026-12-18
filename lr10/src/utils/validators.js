export function priceError({ min, max }) {
  for (const value of [min, max]) {
    if (!Number.isFinite(amount(value)) || value && !/^\d+([.,]\d{1,2})?$/.test(value)) return 'Введите неотрицательную цену';
  }
  if (min && max && amount(min) > amount(max)) return 'Цена «от» больше цены «до»';
  return '';
}

export const amount = value => Number(value.replace(',', '.'));

export const COMMENT_LIMIT = 200;

export function validateOrder({ fullName, email, phone, address, deliveryType, comment }) {
  const errors = {};
  if (!/^[\p{L}]+(?:[-'’ ][\p{L}]+)*\s+[\p{L}]+(?:[-'’ ][\p{L}]+)*$/u.test(fullName.trim())) {
    errors.fullName = 'Введите имя и фамилию буквами';
  }
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.trim())) errors.email = 'Проверьте адрес почты';
  if (!/^\+?[\d ()-]+$/.test(phone.trim()) || !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите от 10 до 15 цифр';
  }
  if (!['courier', 'pickup'].includes(deliveryType)) errors.deliveryType = 'Выберите способ получения';
  if (deliveryType !== 'pickup' && address.trim().length < 5) errors.address = 'Укажите адрес доставки';
  if (comment.length > COMMENT_LIMIT) errors.comment = 'Сократите комментарий до 200 символов';
  return errors;
}
