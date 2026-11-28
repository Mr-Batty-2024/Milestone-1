document.addEventListener('DOMContentLoaded', () => {
  // 1. Status toggle button
  const statusToggleBtn = document.querySelector('#status-toggle-btn');
  const statusReadout = document.querySelector('#status-readout');

  if (statusToggleBtn && statusReadout) {
    const statuses = [
      'Portfolio Showcase Ready',
      'Open to Front-End & Accessibility Work',
      'Building Interactive Web Projects'
    ];
    let statusIndex = 0;

    statusToggleBtn.addEventListener('click', () => {
      statusIndex = (statusIndex + 1) % statuses.length;
      statusReadout.textContent = statuses[statusIndex];
    });
  }

  // 2. Live accent/highlight style preview
  const accentColorInput = document.querySelector('#accent-color-input');
  const styleTargetBox = document.querySelector('#style-target-box');

  if (accentColorInput && styleTargetBox) {
    accentColorInput.addEventListener('input', () => {
      const value = accentColorInput.value.trim();

      if (!value) {
        styleTargetBox.classList.remove('highlight');
        styleTargetBox.style.borderColor = '';
        styleTargetBox.style.backgroundColor = '';
        return;
      }

      if (value.toLowerCase() === 'highlight') {
        styleTargetBox.classList.add('highlight');
        styleTargetBox.style.borderColor = '';
        styleTargetBox.style.backgroundColor = '';
      } else {
        styleTargetBox.classList.remove('highlight');
        styleTargetBox.style.borderColor = value;
        styleTargetBox.style.backgroundColor = '';
      }
    });
  }

  // 3. Dynamic item list with keyboard-accessible remove buttons
  const dynamicListForm = document.querySelector('#dynamic-list-form');
  const newItemInput = document.querySelector('#new-item-input');
  const dynamicItemList = document.querySelector('#dynamic-item-list');

  if (dynamicListForm && newItemInput && dynamicItemList) {
    dynamicListForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = newItemInput.value.trim();
      if (!text) return;

      const listItem = document.createElement('li');
      const textSpan = document.createElement('span');
      textSpan.textContent = text;

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.textContent = 'Remove';
      removeButton.setAttribute('aria-label', `Remove ${text}`);

      removeButton.addEventListener('click', () => {
        listItem.remove();
      });

      listItem.append(textSpan, ' ', removeButton);
      dynamicItemList.appendChild(listItem);

      newItemInput.value = '';
      newItemInput.focus();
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
});
