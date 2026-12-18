const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function countPhoneDigits(phone) {
  return String(phone || '').replace(/\D/g, '').length;
}

export function validateOrderForm(values) {
  const errors = {};
  const name = String(values.name || '').trim();
  const email = String(values.email || '').trim();
  const phone = String(values.phone || '').trim();
  const topic = String(values.topic || '').trim();
  const comment = String(values.comment || '').trim();

  if (!name) {
    errors.name = 'Введите ваше имя.';
  } else if (name.length < 2) {
    errors.name = 'Имя должно содержать не менее 2 символов.';
  }

  if (!email) {
    errors.email = 'Введите адрес электронной почты.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Введите корректный e-mail (например, name@example.ru).';
  }

  const phoneDigits = countPhoneDigits(phone);
  if (!phone) {
    errors.phone = 'Введите контактный номер телефона.';
  } else if (phoneDigits < 10 || phoneDigits > 15) {
    errors.phone = 'Введите корректный номер телефона (минимум 10 цифр, например +7 999 123-45-67).';
  }

  if (!topic) {
    errors.topic = 'Выберите товар или тему заявки.';
  }

  if (comment.length > 500) {
    errors.comment = 'Комментарий не должен превышать 500 символов.';
  }

  if (!values.consent) {
    errors.consent = 'Необходимо подтвердить согласие на обработку персональных данных.';
  }

  return errors;
}
