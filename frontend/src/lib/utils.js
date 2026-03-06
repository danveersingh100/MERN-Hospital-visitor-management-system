//  Format Date & Time
export const formatDateTime = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleString();
};

//  Format Only Date
export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString();
};

//  Phone Validation
export const isValidPhone = (phone) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

//  Email Validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@ ]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

