export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Indian mobile: 10 digits starting 6-9, optional +91 / 0 prefix. */
export const isIndianPhone = (v) => /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/.test(v.replace(/\s+/g, ''));

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Enter your password.';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters.';
  return errors;
}

export function validateSignup({ name, email, phone, password, confirm, agree }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!isEmail(email)) errors.email = 'Enter a valid email address.';
  if (!phone.trim()) errors.phone = 'Enter your mobile number.';
  else if (!isIndianPhone(phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (password.length < 8) errors.password = 'Use at least 8 characters.';
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    errors.password = 'Include at least one letter and one number.';
  if (confirm !== password) errors.confirm = 'Passwords do not match.';
  if (!agree) errors.agree = 'Please accept the terms to continue.';
  return errors;
}

export function validateListing(values, specFields, imageCount) {
  const errors = {};
  if (values.title.trim().length < 8) errors.title = 'Title should be at least 8 characters.';
  if (!values.category) errors.category = 'Choose a category.';
  const price = Number(values.price);
  if (!values.price) errors.price = 'Enter a price.';
  else if (!Number.isFinite(price) || price <= 0) errors.price = 'Enter a valid amount greater than 0.';
  if (values.listingType === 'rent' && !values.pricePeriod) errors.pricePeriod = 'Choose a rental period.';
  if (!values.city) errors.city = 'Choose a city.';
  if (values.area.trim().length < 2) errors.area = 'Enter the locality or area.';
  if (values.description.trim().length < 30) errors.description = 'Describe your listing in at least 30 characters.';
  if (imageCount < 1) errors.images = 'Add at least one photo.';
  specFields.forEach((f) => {
    if (f.required && !String(values.specs[f.key] ?? '').trim()) errors[`spec_${f.key}`] = `${f.label} is required.`;
  });
  return errors;
}
