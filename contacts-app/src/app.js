import { createContact } from './contact.js';
import { saveContacts, loadContacts } from './storage.js';
import { renderContacts } from './ui.js';

const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const addBtn = document.getElementById('addContactBtn');
const contactList = document.getElementById('contactList');

let contacts = loadContacts();
let editingId = null;

function addOrUpdateContact() {
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!firstName || !lastName || !phone || !email) return alert('Заповніть усі поля!');

  if (editingId) {
    contacts = contacts.map(c =>
      c.id === editingId ? { ...c, firstName, lastName, phone, email } : c
    );
    editingId = null;
    addBtn.textContent = 'Додати';
  } else {
    const contact = createContact(firstName, lastName, phone, email);
    contacts.push(contact);
  }

  saveContacts(contacts);
  renderContacts(contactList, contacts, deleteContact, editContact);
  clearInputs();
}

function deleteContact(id) {
  contacts = contacts.filter(c => c.id !== id);
  saveContacts(contacts);
  renderContacts(contactList, contacts, deleteContact, editContact);
}

function editContact(id) {
  const contact = contacts.find(c => c.id === id);
  if (!contact) return;

  firstNameInput.value = contact.firstName;
  lastNameInput.value = contact.lastName;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;

  editingId = id;
  addBtn.textContent = 'Зберегти';
}

function clearInputs() {
  firstNameInput.value = '';
  lastNameInput.value = '';
  phoneInput.value = '';
  emailInput.value = '';
}

addBtn.addEventListener('click', addOrUpdateContact);

// Початковий рендер
renderContacts(contactList, contacts, deleteContact, editContact);
