const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button')];
const books = [...document.querySelectorAll('.shelf .book')];
const count = document.getElementById('book-count');

filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button');
  if (!selected || !filters.contains(selected)) return;

  const genre = selected.dataset.genre;
  let visible = 0;
  for (const book of books) {
    book.hidden = genre !== 'all' && book.dataset.genre !== genre;
    if (!book.hidden) visible += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  count.textContent = visible === 1 ? '1 book shown.' : `${visible} books shown.`;
});

filters.hidden = false;
