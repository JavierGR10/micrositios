interface EventModalOptions {
  modal: HTMLElement;
}

export const setupEventModal = ({ modal }: EventModalOptions) => {
  if (modal.dataset.eventModalInitialized === 'true') {
    return;
  }

  const cardSelector = modal.dataset.cardSelector;
  const modalImage = modal.querySelector<HTMLImageElement>('[data-event-modal-image]');
  const modalTitle = modal.querySelector<HTMLElement>('[data-event-modal-title]');
  const modalHref = modal.querySelector<HTMLAnchorElement>('[data-event-modal-link]');

  if (!cardSelector || !modalImage || !modalTitle || !modalHref) {
    return;
  }

  modal.dataset.eventModalInitialized = 'true';

  document.querySelectorAll<HTMLElement>(cardSelector).forEach((card) => {
    card.addEventListener('click', () => {
      const { image, flyer, title, href } = card.dataset;
      const modalImageSrc = flyer || image;

      if (!modalImageSrc || !title || !href) {
        return;
      }

      modalImage.src = modalImageSrc;
      modalImage.alt = title;
      modalTitle.textContent = title;
      modalHref.href = href;
    });
  });

  let scrollY = 0;

  modal.addEventListener('toggle', (event) => {
    const popoverEvent = event as ToggleEvent;

    if (popoverEvent.newState === 'open') {
      scrollY = window.scrollY;

      document.body.style.top = `-${scrollY}px`;
      document.body.setAttribute('data-scroll-lock', '');
      document.documentElement.setAttribute('data-modal-open', '');
      return;
    }

    document.body.removeAttribute('data-scroll-lock');
    document.body.style.top = '';
    document.documentElement.removeAttribute('data-modal-open');

    window.scrollTo(0, scrollY);
  });
};