export const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
export const formatOrPlaceholder = (value, suffix = '') => value == null || value === '' ? '[PLACEHOLDER]' : `${value}${suffix}`;
export const whatsappUrl = (phone, text = '') => {
  if (!phone) return null;
  const digits = String(phone).replace(/\D/g, '').replace(/^0/, '62');
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};
export const mapsRoute = (lat, lng) => {
  if (lat == null || lng == null || lat === '' || lng === '') return null;
  const latitude = Number(lat);
  const longitude = Number(lng);
  return Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180
    ? `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}` : null;
};
