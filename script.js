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
  // 4. Contact form validation on about.html (DOM error messages, no alert())
  const contactForm = document.querySelector('.contact-form');
  const userName = document.querySelector('#user-name');
  const userEmail = document.querySelector('#user-email');
  const userMessage = document.querySelector('#user-message');
  const formError = document.querySelector('#form-error');

  function validateContactForm() {
    if (!contactForm || !userName || !userEmail || !userMessage || !formError) {
      return false;
    }

    const errors = [];

    if (!userName.value.trim()) {
      errors.push('Please enter your name.');
      userName.setAttribute('aria-invalid', 'true');
    } else {
      userName.removeAttribute('aria-invalid');
    }

    const emailValue = userEmail.value.trim();
    if (!emailValue || !emailValue.includes('@')) {
      errors.push('Please enter a valid email address.');
      userEmail.setAttribute('aria-invalid', 'true');
    } else {
      userEmail.removeAttribute('aria-invalid');
    }

    if (!userMessage.value.trim()) {
      errors.push('Please enter a message.');
      userMessage.setAttribute('aria-invalid', 'true');
    } else {
      userMessage.removeAttribute('aria-invalid');
    }

    if (errors.length > 0) {
      formError.textContent = errors.join(' ');
      formError.style.display = 'block';
      return false;
    }

    formError.textContent = '';
    formError.style.display = 'none';
    return true;
  }

  if (contactForm) {
    [userName, userEmail, userMessage].forEach((input) => {
      if (input) {
        input.addEventListener('input', () => {
          if (formError && formError.style.display === 'block') {
            validateContactForm();
          }
        });
      }
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (validateContactForm()) {
        formError.textContent = '';
        formError.style.display = 'none';
        contactForm.reset();
      }
    });
  }

  // 5. Optional API fetch() with error handling for #github-profile
  const githubProfile = document.querySelector('#github-profile');

  async function loadGitHubProfile() {
    if (!githubProfile) return;

    try {
      const response = await fetch('https://api.github.com/users/Mr-Batty-2024');
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const data = await response.json();
      githubProfile.textContent = '';

      const nameHeading = document.createElement('h3');
      nameHeading.textContent = data.name || data.login;

      const bioText = document.createElement('p');
      bioText.textContent = data.bio || 'Developer building accessible web applications.';

      const statsText = document.createElement('p');
      statsText.textContent = `Public repositories: ${data.public_repos} · Followers: ${data.followers}`;

      const profileLink = document.createElement('a');
      profileLink.href = data.html_url;
      profileLink.target = '_blank';
      profileLink.rel = 'noopener noreferrer';
      profileLink.textContent = 'Visit GitHub Profile';

      githubProfile.append(nameHeading, bioText, statsText, profileLink);
    } catch (error) {
      githubProfile.textContent = '';
      const errorParagraph = document.createElement('p');
      errorParagraph.textContent = 'Could not load GitHub profile information right now.';
      githubProfile.appendChild(errorParagraph);
    }
  }

  loadGitHubProfile();

                          
