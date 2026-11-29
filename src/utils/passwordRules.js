export const PASSWORD_RULES = [
  {
    id: 'length',
    label: 'At least 6 characters',
    test: (value) => value.length >= 6,
  },
  {
    id: 'letter',
    label: 'Letters (A–Z)',
    test: (value) => /[A-Za-z]/.test(value),
  },
  {
    id: 'number',
    label: 'Numbers (0–9)',
    test: (value) => /\d/.test(value),
  },
  {
    id: 'special',
    label: 'A special character: @ # $ % ^ & + = ! * _ -',
    test: (value) => /[@#$%^&+=!*_-]/.test(value),
  },
]

export function isPasswordValid(value) {
  return PASSWORD_RULES.every((rule) => rule.test(value))
}