export function createContact(firstName, lastName, phone, email) {
  return {
    id: Date.now(),
    firstName,
    lastName,
    phone,
    email
  };
}
