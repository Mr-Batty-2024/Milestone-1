// 1. Button click changes visible DOM content
const statusBtn = document.querySelector('#status-toggle-btn');
const statusReadout = document.querySelector('#status-readout');

if (statusBtn && statusReadout) {
  const states = [
    'Status: Portfolio Showcase Ready',
    'Status: Exploring New Ideas',
    'Status: DOM Interactions Active'
  ];
  let currentIndex = 0;

  statusBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % states.length;
    statusReadout.textContent = states[currentIndex];
  });
}

// 2. Input updates element style and CSS class in real time
const colorInput = document.querySelector('#accent-color-input');
const stylePreview = document.querySelector('#style-target-box');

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
      stylePreview.style.backgroundColor = rawValue ? `${rawValue}18` : '';
    }
  });
}

// 3 & 4. Dynamic list using createElement, appendChild, and item removal
const itemForm = document.querySelector('#dynamic-list-form');
const itemInput = document.querySelector('#new-item-input');
const dynamicList = document.querySelector('#dynamic-item-list');

if (itemForm && itemInput && dynamicList) {
  itemForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const labelText = itemInput.value.trim();
    if (!labelText) return;

    const listItem = document.createElement('li');
    listItem.className = 'dynamic-list-item';

    const textSpan = document.createElement('span');
    textSpan.textContent = labelText;

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-item-btn';
    removeButton.textContent = 'Remove';
    removeButton.setAttribute('aria-label', `Remove ${labelText}`);

    removeButton.addEventListener('click', () => {
      listItem.remove();
    });

    listItem.appendChild(textSpan);
    listItem.appendChild(removeButton);
    dynamicList.appendChild(listItem);

    itemInput.value = '';
    itemInput.focus();
  });
}
