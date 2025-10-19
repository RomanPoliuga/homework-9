export function renderContacts(listElement, contacts, onDelete, onEdit) {
  listElement.innerHTML = '';

  contacts.forEach(contact => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${contact.firstName} ${contact.lastName} - ${contact.phone} (${contact.email})</span>
      <div>
        <button class="edit">Редагувати</button>
        <button class="delete">Видалити</button>
      </div>
    `;

    li.querySelector('.delete').addEventListener('click', () => onDelete(contact.id));
    li.querySelector('.edit').addEventListener('click', () => onEdit(contact.id));
    listElement.appendChild(li);
  });
}
