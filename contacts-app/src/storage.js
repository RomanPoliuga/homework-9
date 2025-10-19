const STORAGE_KEY = 'contacts';

export function saveContacts(contacts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

export function loadContacts() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}
