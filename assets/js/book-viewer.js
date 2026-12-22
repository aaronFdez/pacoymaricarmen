export function initBookViewer(dialog) {
  const bookEl = dialog.querySelector('#viewer-book');
  const titleEl = dialog.querySelector('#viewer-title');
  const sectionLabelEl = dialog.querySelector('#viewer-section-label');
  const counterEl = dialog.querySelector('#viewer-counter');
  const prevBtn = dialog.querySelector('#viewer-prev');
  const nextBtn = dialog.querySelector('#viewer-next');
  const autoBtn = dialog.querySelector('#viewer-auto');
  const restartBtn = dialog.querySelector('#viewer-restart');
  const closeBtn = dialog.querySelector('#viewer-close');
  const playIcon = autoBtn.querySelector('[data-icon="play"]');
  const pauseIcon = autoBtn.querySelector('[data-icon="pause"]');
  const autoLabel = autoBtn.querySelector('.book-ctrl-label');

  let pages = [];
  let current = 0;
  let autoTimer = null;
  let flipSound = null;
  let flipSoundSrc = '';

  function playPageFlip() {
    if (!flipSound) return;
    flipSound.currentTime = 0;
    flipSound.play().catch(() => {});
  }

  function setAutoButtonState(playing) {
    playIcon.hidden = playing;
    pauseIcon.hidden = !playing;
    autoLabel.textContent = playing ? 'Pausar' : 'Reproducir solo';
    autoBtn.setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir solo');
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      setAutoButtonState(false);
    }
  }

  function updateUI() {
    const total = pages.length;
    if (!total) return;
    counterEl.textContent = `${current + 1} / ${total}`;
    sectionLabelEl.textContent = pages[current].label;
    prevBtn.disabled = current <= 0;
    nextBtn.disabled = current >= total - 1;
  }

  function buildBook() {
    const fragment = document.createDocumentFragment();
    pages.forEach((p, i) => {
      const div = document.createElement('div');
      div.className = 'book-page';
      div.style.zIndex = pages.length - i;
      const img = document.createElement('img');
      img.src = p.src;
      img.alt = p.label;
      img.decoding = 'async';
      div.appendChild(img);
      fragment.appendChild(div);
    });
    bookEl.replaceChildren(fragment);
    updateUI();
  }

  function nextPage() {
    if (current < pages.length - 1) {
      bookEl.children[current].classList.add('flipped');
      current++;
      playPageFlip();
      updateUI();
    } else {
      stopAuto();
    }
  }

  function prevPage() {
    if (current > 0) {
      current--;
      bookEl.children[current].classList.remove('flipped');
      playPageFlip();
      updateUI();
    }
  }

  function restart() {
    stopAuto();
    current = 0;
    Array.from(bookEl.children).forEach((el) => el.classList.remove('flipped'));
    updateUI();
  }

  function toggleAuto() {
    if (autoTimer) {
      stopAuto();
      return;
    }
    if (current >= pages.length - 1) {
      restart();
    } else {
      nextPage();
    }
    setAutoButtonState(true);
    autoTimer = setInterval(nextPage, 3500);
  }

  function close() {
    stopAuto();
    if (dialog.open) {
      dialog.close();
    }
  }

  function open(book) {
    stopAuto();
    pages = book.pages || [];
    current = 0;
    titleEl.textContent = book.title || '';
    if (book.flipSound && book.flipSound !== flipSoundSrc) {
      flipSoundSrc = book.flipSound;
      flipSound = new Audio(book.flipSound);
      flipSound.preload = 'auto';
    }
    buildBook();
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  nextBtn.addEventListener('click', () => { stopAuto(); nextPage(); });
  prevBtn.addEventListener('click', () => { stopAuto(); prevPage(); });
  restartBtn.addEventListener('click', restart);
  autoBtn.addEventListener('click', toggleAuto);
  closeBtn.addEventListener('click', close);
  dialog.addEventListener('close', stopAuto);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!dialog.open) return;
    if (e.key === 'ArrowRight') {
      stopAuto();
      nextPage();
    }
    if (e.key === 'ArrowLeft') {
      stopAuto();
      prevPage();
    }
  });

  return { open, close };
}