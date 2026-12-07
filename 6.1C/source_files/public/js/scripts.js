const btn = document.getElementById('get-books-btn');
const list = document.getElementById('book-list');
const details = document.getElementById('book-details');

async function getData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = await res.json();
  return body.data;
}

function renderList(books) {
  list.innerHTML = '';
  if (!Array.isArray(books) || books.length === 0) {
    list.textContent = 'No books found.';
    return;
  }
  for (const book of books) {
    const li = document.createElement('li');
    li.textContent = `${book.title} ${book.price} AUD`;
    li.addEventListener('click', () => loadBook(book.id));
    list.appendChild(li);
  }
}

function renderDetails(book) {
  details.innerHTML = '';
  const fields = [
    ['Title', book.title],
    ['Author', book.author],
    ['Year', book.year],
    ['Genre', book.genre],
    ['Summary', book.summary],
    ['Price (AUD)', book.price]
  ];
  for (const [label, value] of fields) {
    const p = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = `${label}: `;
    p.appendChild(strong);
    p.append(value);
    details.appendChild(p);
  }
}

async function loadBooks() {
  list.textContent = 'Loading...';
  details.innerHTML = '';
  try {
    renderList(await getData('/api/books'));
  } catch (err) {
    console.error('Error fetching books:', err);
    list.textContent = 'Error fetching books.';
  }
}

async function loadBook(id) {
  details.textContent = 'Loading...';
  try {
    renderDetails(await getData(`/api/books/${encodeURIComponent(id)}`));
  } catch (err) {
    console.error('Error fetching book:', err);
    details.textContent = 'Error fetching book details.';
  }
}

btn.addEventListener('click', loadBooks);
