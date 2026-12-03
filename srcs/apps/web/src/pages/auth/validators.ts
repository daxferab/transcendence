export function isValidEmail(email: string): boolean {
  console.log("validating:", email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidPassword(password: string): boolean {
  return password.length >= 8;
}
