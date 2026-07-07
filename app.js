const CONFIG = {
  brandName: 'V7L prod',
  telegramContact: 'https://t.me/your_username',
  botLink: 'https://t.me/your_bot',
};

function isPlaceholder(value) {
  return !value || value.includes('your_username') || value.includes('your_bot');
}

function openTelegramContact(event) {
  event.preventDefault();

  if (isPlaceholder(CONFIG.telegramContact)) {
    alert('Поменяйте ссылку telegramContact в файле app.js на свой Telegram username.');
    return;
  }

  if (window.Telegram?.WebApp?.openTelegramLink) {
    window.Telegram.WebApp.openTelegramLink(CONFIG.telegramContact);
    return;
  }

  window.open(CONFIG.telegramContact, '_blank', 'noopener');
}

function updateLinks() {
  document.querySelectorAll('[data-open-contact]').forEach((link) => {
    link.addEventListener('click', openTelegramContact);
  });

  document.querySelectorAll('[data-contact-text]').forEach((node) => {
    if (!isPlaceholder(CONFIG.telegramContact)) {
      node.textContent = CONFIG.telegramContact.replace('https://t.me/', '@');
    }
  });

  document.querySelectorAll('[data-bot-link]').forEach((node) => {
    if (!isPlaceholder(CONFIG.botLink)) {
      node.href = CONFIG.botLink;
      node.textContent = CONFIG.botLink.replace('https://t.me/', '@');
    }
  });
}

function highlightCurrentNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach((link) => {
    if (link.getAttribute('data-nav') === current) {
      link.classList.add('is-active');
    }
  });
}

function setupTelegramWebApp() {
  const tg = window.Telegram?.WebApp;
  if (!tg) return;

  tg.ready();
  tg.expand();
  document.body.classList.add('is-tg');

  try {
    tg.setHeaderColor('#0f090b');
    tg.setBackgroundColor('#090608');
  } catch (error) {
    console.warn('Не удалось установить цвета Telegram WebApp:', error);
  }

  if (!isPlaceholder(CONFIG.telegramContact) && tg.MainButton) {
    tg.MainButton.setText('Связаться в Telegram');
    tg.MainButton.color = '#ff3048';
    tg.MainButton.textColor = '#ffffff';
    tg.MainButton.show();
    tg.MainButton.onClick(() => {
      if (tg.openTelegramLink) {
        tg.openTelegramLink(CONFIG.telegramContact);
      } else {
        window.open(CONFIG.telegramContact, '_blank', 'noopener');
      }
    });
  }

  const current = window.location.pathname.split('/').pop() || 'index.html';
  if (current !== 'index.html' && tg.BackButton) {
    tg.BackButton.show();
    tg.BackButton.onClick(() => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = 'index.html';
      }
    });
  }
}

updateLinks();
highlightCurrentNav();
setupTelegramWebApp();
