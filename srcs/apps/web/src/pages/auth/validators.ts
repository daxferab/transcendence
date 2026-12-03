export function isValidEmail(email: string): boolean {
  if (email == "")
    return true;
}

export function isValidPassword(password: string): boolean {
  return password.length >= 8;
}