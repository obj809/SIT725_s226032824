const list = document.getElementById('book-list');

function render(books) {
  list.innerHTML = '';
  if (!Array.isArray(books) || books.length === 0) {
    list.textContent = 'No books found.';
    return;
  }
  for (const book of books) {
    const li = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = book.title;
    li.appendChild(title);
    li.append(` by ${book.author}`);
    list.appendChild(li);
  }
}

async function loadBooks() {
  list.textContent = 'Loading...';
  try {
    const res = await fetch('/api/books');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    render(body.data);
  } catch (err) {
    console.error('Error fetching books:', err);
    list.textContent = 'Error fetching books.';
  }
}

document.addEventListener('DOMContentLoaded', loadBooks);
