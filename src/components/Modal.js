// ============================================
// THALAMUS — Modal Component
// ============================================

let currentModal = null;

export function showModal({ title, content, onClose }) {
  closeModal();

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.id = 'modal-backdrop';

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'modal';

  modal.innerHTML = `
    <div class="modal__header">
      <h3 class="modal__title">${title || ''}</h3>
      <button class="modal__close" id="modal-close-btn">✕</button>
    </div>
    <div class="modal__body" id="modal-body"></div>
  `;

  if (typeof content === 'string') {
    modal.querySelector('.modal__body').innerHTML = content;
  } else if (content instanceof Node) {
    modal.querySelector('.modal__body').appendChild(content);
  }

  const close = () => {
    closeModal();
    if (onClose) onClose();
  };

  backdrop.addEventListener('click', close);
  modal.querySelector('#modal-close-btn').addEventListener('click', close);
  modal.addEventListener('click', e => e.stopPropagation());

  document.body.appendChild(backdrop);
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';

  currentModal = { backdrop, modal };
}

export function closeModal() {
  if (currentModal) {
    currentModal.backdrop.remove();
    currentModal.modal.remove();
    document.body.style.overflow = '';
    currentModal = null;
  }
}
