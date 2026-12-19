const content = {
  uk: {
    title: 'Генератор цитат', eyebrow: 'Щоденне натхнення',
    language: 'Мова', next: 'Нова цитата', copy: 'Копіювати',
    copied: 'Скопійовано.', copyError: 'Не вдалося скопіювати. Виділіть текст вручну.',
    quotes: [
      'Кожен великий задум починається з маленького кроку.',
      'Запитання відчиняють двері до нових знань.',
      'Навіть коротка перерва може подарувати свіжий погляд.',
      'Сміливість зростає з кожною спробою.',
      'Сьогоднішня практика створює завтрашню майстерність.',
      'Зосередженість допомагає помітити важливе.'
    ]
  },
  en: {
    title: 'Quote Generator', eyebrow: 'Daily inspiration',
    language: 'Language', next: 'New quote', copy: 'Copy',
    copied: 'Copied.', copyError: 'Could not copy. Please select the text manually.',
    quotes: [
      'Every great idea begins with a small step.',
      'Questions open doors to new knowledge.',
      'Even a short break can bring a fresh perspective.',
      'Courage grows with every attempt.',
      'Today’s practice builds tomorrow’s mastery.',
      'Focus helps us notice what matters.'
    ]
  },
  pl: {
    title: 'Generator cytatów', eyebrow: 'Codzienna inspiracja',
    language: 'Język', next: 'Nowy cytat', copy: 'Kopiuj',
    copied: 'Skopiowano.', copyError: 'Nie udało się skopiować. Zaznacz tekst ręcznie.',
    quotes: [
      'Każdy wielki pomysł zaczyna się od małego kroku.',
      'Pytania otwierają drzwi do nowej wiedzy.',
      'Nawet krótka przerwa może przynieść świeże spojrzenie.',
      'Odwaga rośnie z każdą próbą.',
      'Dzisiejsza praktyka buduje jutrzejsze mistrzostwo.',
      'Skupienie pomaga dostrzec to, co ważne.'
    ]
  }
};

function nextQuote(language, current, random = Math.random) {
  if (!Object.hasOwn(content, language)) throw new RangeError('Unsupported language');
  const choices = content[language].quotes.filter(quote => quote !== current);
  return choices[Math.floor(random() * choices.length)];
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { content, nextQuote };
}

if (typeof document !== 'undefined') {
  const element = id => document.getElementById(id);
  const selector = element('language');
  let language = selector.value;
  let quoteIndex = 0;

  function renderLanguage() {
    const labels = content[language];
    document.documentElement.lang = language;
    document.title = labels.title;
    for (const id of ['title', 'eyebrow', 'next', 'copy']) {
      element(id).textContent = labels[id];
    }
    element('language-label').textContent = labels.language;
    element('quote').textContent = labels.quotes[quoteIndex];
    element('status').textContent = '';
  }

  selector.addEventListener('change', () => {
    language = selector.value;
    renderLanguage();
  });

  element('next').addEventListener('click', () => {
    const quote = nextQuote(language, element('quote').textContent);
    quoteIndex = content[language].quotes.indexOf(quote);
    element('quote').textContent = quote;
    element('status').textContent = '';
  });

  element('copy').addEventListener('click', async () => {
    const labels = content[language];
    try {
      await navigator.clipboard.writeText(element('quote').textContent);
      element('status').textContent = labels.copied;
    } catch {
      element('status').textContent = labels.copyError;
    }
  });

  renderLanguage();
}

