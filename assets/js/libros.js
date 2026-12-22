import { BOOKS } from './data/books.js';
import { initBookViewer } from './book-viewer.js';

const dialog = document.getElementById('book-viewer-modal');
const book = BOOKS[0];

if (dialog && book) {
  const viewer = initBookViewer(dialog);
  document.querySelectorAll('[data-open-viewer]').forEach((trigger) => {
    trigger.addEventListener('click', () => viewer.open(book));
  });
}