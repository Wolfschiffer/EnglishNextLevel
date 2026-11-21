// Keep image and icon drag previews from exposing artwork or showing a no-drop cursor.
(function () {
  const visualSelector = 'img, svg, picture, canvas';

  function markImagesAsNonDraggable(root) {
    if (!root || root.nodeType !== 1) return;

    const images = [];
    if (root.matches('img')) images.push(root);
    images.push(...root.querySelectorAll('img'));

    images.forEach((image) => {
      image.draggable = false;
      image.setAttribute('draggable', 'false');

      const imageLink = image.closest('a[href]');
      if (imageLink) {
        imageLink.draggable = false;
        imageLink.setAttribute('draggable', 'false');
      }
    });
  }

  function cancelVisualDrag(event) {
    const target = event.target?.nodeType === 1 ? event.target : event.target?.parentElement;
    if (!target) return;

    if (target.closest(visualSelector)) {
      event.preventDefault();
      return;
    }

    const imageLink = target.closest('a[href]');
    if (imageLink?.querySelector(visualSelector)) event.preventDefault();
  }

  markImagesAsNonDraggable(document.documentElement);
  document.addEventListener('dragstart', cancelVisualDrag, true);

  const observer = new MutationObserver((records) => {
    records.forEach((record) => {
      record.addedNodes.forEach(markImagesAsNonDraggable);
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
