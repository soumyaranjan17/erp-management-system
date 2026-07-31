export const patterns = {
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phone: /^[6-9]\d{9}$/,
  gst: /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/,
  pan: /^[A-Z]{5}\d{4}[A-Z]{1}$/,
  aadhar: /^\d{4}\s?\d{4}\s?\d{4}$/,
  pincode: /^\d{6}$/,
};

export const rules = {
  required: (label) => ({ required: `${label} is required` }),
  email: { pattern: { value: patterns.email, message: 'Enter a valid email address' } },
  phone: { pattern: { value: patterns.phone, message: 'Enter a valid 10-digit mobile number' } },
  gst: { pattern: { value: patterns.gst, message: 'Enter a valid 15-character GSTIN' } },
  pan: { pattern: { value: patterns.pan, message: 'Enter a valid PAN (e.g. ABCDE1234F)' } },
  aadhar: { pattern: { value: patterns.aadhar, message: 'Enter a valid 12-digit Aadhaar number' } },
  pincode: { pattern: { value: patterns.pincode, message: 'Enter a valid 6-digit pincode' } },
};

export function buildValidation(field) {
  const v = {};
  if (field.required) v.required = `${field.label} is required`;
  if (field.type === 'email') Object.assign(v, rules.email);
  if (field.validate === 'phone') Object.assign(v, rules.phone);
  if (field.validate === 'gst') Object.assign(v, rules.gst);
  if (field.validate === 'pan') Object.assign(v, rules.pan);
  if (field.validate === 'aadhar') Object.assign(v, rules.aadhar);
  if (field.validate === 'pincode') Object.assign(v, rules.pincode);
  if (field.minLength) v.minLength = { value: field.minLength, message: `Minimum ${field.minLength} characters` };
  return v;
}
