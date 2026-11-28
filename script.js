document.addEventListener('DOMContentLoaded', () => {
  const statusButton = document.querySelector('#status-toggle-btn');
  const statusReadout = document.querySelector('#status-readout');

  const colorInput = document.querySelector('#accent-color-input');
  const stylePreview = document.querySelector('#style-target-box');

  const listForm = document.querySelector('#dynamic-list-form');
  const itemInput = document.querySelector('#new-item-input');
  const itemList = document.querySelector('#dynamic-item-list');

  // 1. Update status text on click
  const statusMessages = [
    'Status: Portfolio Showcase Ready',
    'Status: Exploring New Ideas',
    'Status: DOM Interactions Active'
  ];
  let statusIndex = 0;

  if (statusButton && statusReadout) {
    statusButton.addEventListener('click', () => {
      statusIndex = (statusIndex + 1) % statusMessages.length;
      statusReadout.textContent = statusMessages[statusIndex];
    });
  }

  // 2. Live style/class changes from input
  if (colorInput && stylePreview) {
    colorInput.addEventListener('input', () => {
      const rawValue = colorInput.value.trim();

      if (rawValue.toLowerCase() === 'highlight') {
        stylePreview.classList.add('is-highlighted');
        stylePreview.style.borderColor = '';
        stylePreview.style.backgroundColor = '';
      } else {
        stylePreview.classList.remove('is-highlighted');
        stylePreview.style.borderColor = rawValue || '';
        stylePreview.style.backgroundColor = rawValue
          ? `color-mix(in srgb, ${rawValue} 18%, transparent)`
          : '';
      }
    });
  }

  // 3. Dynamically create and remove list items
  if (listForm && itemInput && itemList) {
    listForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const itemText = itemInput.value.trim();
      if (!itemText) {
        return;
      }

      const listItem = document.createElement('li');
      listItem.className = 'dynamic-list-item';

      const textSpan = document.createElement('span');
      textSpan.textContent = itemText;

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'btn btn-secondary remove-item-btn';
      removeButton.textContent = 'Remove';
      removeButton.setAttribute('aria-label', `Remove ${itemText}`);

      removeButton.addEventListener('click', () => {
        listItem.remove();
      });

      listItem.appendChild(textSpan);
      listItem.appendChild(removeButton);
      itemList.appendChild(listItem);

      itemInput.value = '';
      itemInput.focus();
    });
  }
});
