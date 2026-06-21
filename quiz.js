(function () {
  const WHATSAPP = "79150385474";
  const PHONE = "+79150385474";

  const iconMap = {
    repair: "display-repair.svg",
    accessory: "accessories.svg",
    print: "print-copy.svg",
    consult: "appointment.svg",
    phone: "phone.svg",
    tablet: "phone-accessories.svg",
    laptop: "laptop-repair.svg",
    watch: "clock.svg",
    headphones: "headphones.svg",
    other: "appointment.svg",
    glass: "protective-glass.svg",
    film: "film.svg",
    cable: "cable.svg",
    charger: "charger.svg",
    case: "case.svg",
    battery: "battery.svg",
    water: "water-damage.svg",
    charge: "charging-port.svg",
    data: "data-transfer.svg",
    docs: "documents-photo.svg",
    clock: "clock.svg"
  };

  const state = {
    step: "need",
    history: [],
    answers: {}
  };

  const labels = {
    requestType: "Тип заявки",
    device: "Устройство",
    brand: "Бренд",
    model: "Модель",
    problem: "Проблема",
    urgency: "Срочность",
    accessory: "Аксессуар",
    accessoryDevice: "Для устройства",
    printService: "Услуга",
    pages: "Страниц",
    name: "Имя",
    phone: "Телефон",
    comment: "Комментарий"
  };

  const steps = {
    need: {
      question: "Что вам нужно?",
      progress: 14,
      options: [
        option("Ремонт устройства", "repair", "requestType", "Ремонт устройства", "repair-device"),
        option("Купить аксессуар", "accessory", "requestType", "Купить аксессуар", "accessory-type"),
        option("Печать / фото / документы", "print", "requestType", "Печать / фото / документы", "print-service"),
        option("Консультация мастера", "consult", "requestType", "Консультация мастера", "final")
      ]
    },
    "repair-device": {
      question: "Что нужно отремонтировать?",
      progress: 28,
      options: [
        option("Телефон", "phone", "device", "Телефон", "phone-brand"),
        option("Планшет", "tablet", "device", "Планшет", "repair-model"),
        option("Ноутбук", "laptop", "device", "Ноутбук", "repair-model"),
        option("Смарт-часы", "watch", "device", "Смарт-часы", "repair-model"),
        option("Наушники", "headphones", "device", "Наушники", "repair-model"),
        option("Другое устройство", "other", "device", "Другое устройство", "repair-model")
      ]
    },
    "phone-brand": {
      question: "Какая марка телефона?",
      progress: 42,
      options: [
        option("iPhone", "phone", "brand", "iPhone", "iphone-model"),
        option("Samsung", "phone", "brand", "Samsung", "phone-model"),
        option("Xiaomi / Redmi / Poco", "phone", "brand", "Xiaomi / Redmi / Poco", "phone-model"),
        option("Honor", "phone", "brand", "Honor", "phone-model"),
        option("Huawei", "phone", "brand", "Huawei", "phone-model"),
        option("Realme", "phone", "brand", "Realme", "phone-model"),
        option("Tecno / Infinix", "phone", "brand", "Tecno / Infinix", "phone-model"),
        option("Другая марка", "other", "brand", "Другая марка", "phone-model"),
        option("Не знаю", "consult", "brand", "Не знаю", "phone-model")
      ]
    },
    "iphone-model": {
      question: "Выберите модель iPhone",
      progress: 56,
      options: [
        option("iPhone 16 / 16 Plus / 16 Pro / 16 Pro Max", "phone", "model", "iPhone 16 / 16 Plus / 16 Pro / 16 Pro Max", "repair-problem"),
        option("iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max", "phone", "model", "iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max", "repair-problem"),
        option("iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max", "phone", "model", "iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max", "repair-problem"),
        option("iPhone 13 / 13 mini / 13 Pro / 13 Pro Max", "phone", "model", "iPhone 13 / 13 mini / 13 Pro / 13 Pro Max", "repair-problem"),
        option("iPhone 12 / 12 mini / 12 Pro / 12 Pro Max", "phone", "model", "iPhone 12 / 12 mini / 12 Pro / 12 Pro Max", "repair-problem"),
        option("iPhone 11 / 11 Pro / 11 Pro Max", "phone", "model", "iPhone 11 / 11 Pro / 11 Pro Max", "repair-problem"),
        option("iPhone XR / XS / XS Max", "phone", "model", "iPhone XR / XS / XS Max", "repair-problem"),
        option("iPhone X / 8 / 7 / SE", "phone", "model", "iPhone X / 8 / 7 / SE", "repair-problem"),
        option("Не знаю модель", "consult", "model", "Не знаю модель", "repair-problem")
      ]
    },
    "phone-model": {
      question: "Укажите модель устройства",
      progress: 56,
      input: {
        label: "Модель телефона",
        placeholder: "Например, Samsung A52 или Redmi Note 12",
        key: "model",
        next: "repair-problem"
      }
    },
    "repair-model": {
      question: "Укажите модель устройства",
      progress: 48,
      input: {
        label: "Модель устройства",
        placeholder: "Например, iPad 9, Asus VivoBook, Amazfit GTS",
        key: "model",
        next: "repair-problem"
      }
    },
    "repair-problem": {
      question: "Что случилось?",
      progress: 70,
      options: [
        option("Разбит экран", "glass", "problem", "Разбит экран", "repair-urgency"),
        option("Быстро садится батарея", "battery", "problem", "Быстро садится батарея", "repair-urgency"),
        option("Не заряжается", "charge", "problem", "Не заряжается", "repair-urgency"),
        option("Попала вода", "water", "problem", "Попала вода", "repair-urgency"),
        option("Не работает динамик / микрофон", "phone", "problem", "Не работает динамик / микрофон", "repair-urgency"),
        option("Не включается", "repair", "problem", "Не включается", "repair-urgency"),
        option("Зависает / тормозит", "laptop", "problem", "Зависает / тормозит", "repair-urgency"),
        option("Нужно перенести данные", "data", "problem", "Нужно перенести данные", "repair-urgency"),
        option("Другая проблема", "other", "problem", "Другая проблема", "repair-urgency")
      ]
    },
    "repair-urgency": {
      question: "Как срочно нужен ремонт?",
      progress: 84,
      options: [
        option("Сегодня", "clock", "urgency", "Сегодня", "final"),
        option("Завтра", "clock", "urgency", "Завтра", "final"),
        option("В течение недели", "clock", "urgency", "В течение недели", "final"),
        option("Просто узнать цену", "consult", "urgency", "Просто узнать цену", "final")
      ]
    },
    "accessory-type": {
      question: "Что хотите купить?",
      progress: 35,
      options: [
        option("Пленка", "film", "accessory", "Пленка", "accessory-device"),
        option("Защитное стекло", "glass", "accessory", "Защитное стекло", "accessory-device"),
        option("Кабель", "cable", "accessory", "Кабель", "accessory-device"),
        option("Зарядка", "charger", "accessory", "Зарядка", "accessory-device"),
        option("Чехол", "case", "accessory", "Чехол", "accessory-device"),
        option("Наушники", "headphones", "accessory", "Наушники", "accessory-device"),
        option("Аксессуар для ноутбука", "laptop", "accessory", "Аксессуар для ноутбука", "accessory-device"),
        option("Другое", "other", "accessory", "Другое", "accessory-device")
      ]
    },
    "accessory-device": {
      question: "Для какого устройства?",
      progress: 58,
      options: [
        option("iPhone", "phone", "accessoryDevice", "iPhone", "accessory-model"),
        option("Samsung", "phone", "accessoryDevice", "Samsung", "accessory-model"),
        option("Xiaomi / Redmi / Poco", "phone", "accessoryDevice", "Xiaomi / Redmi / Poco", "accessory-model"),
        option("Honor", "phone", "accessoryDevice", "Honor", "accessory-model"),
        option("Huawei", "phone", "accessoryDevice", "Huawei", "accessory-model"),
        option("Планшет", "tablet", "accessoryDevice", "Планшет", "accessory-model"),
        option("Ноутбук", "laptop", "accessoryDevice", "Ноутбук", "accessory-model"),
        option("Другое", "other", "accessoryDevice", "Другое", "accessory-model")
      ]
    },
    "accessory-model": {
      question: "Укажите модель устройства",
      progress: 78,
      input: {
        label: "Модель устройства",
        placeholder: "Например, iPhone 13 или Honor 90",
        key: "model",
        next: "final"
      }
    },
    "print-service": {
      question: "Какая услуга нужна?",
      progress: 42,
      options: [
        option("Печать А4", "print", "printService", "Печать А4", "print-pages"),
        option("Копия документа", "docs", "printService", "Копия документа", "print-pages"),
        option("Сканирование", "print", "printService", "Сканирование", "print-pages"),
        option("Фото на документы", "docs", "printService", "Фото на документы", "print-pages"),
        option("Распечатать с телефона", "phone", "printService", "Распечатать с телефона", "print-pages"),
        option("Другое", "other", "printService", "Другое", "print-pages")
      ]
    },
    "print-pages": {
      question: "Сколько примерно страниц?",
      progress: 72,
      options: [
        option("1-5", "docs", "pages", "1-5", "final"),
        option("5-20", "docs", "pages", "5-20", "final"),
        option("20-50", "docs", "pages", "20-50", "final"),
        option("50+", "docs", "pages", "50+", "final"),
        option("Не знаю", "consult", "pages", "Не знаю", "final")
      ]
    }
  };

  document.querySelectorAll("[data-quiz]").forEach(initQuiz);
  if (document.body.dataset.quizStandalone === "true") initNav();

  function option(title, icon, key, value, next) {
    return { title, icon, key, value, next };
  }

  function initQuiz(root) {
    render(root);
  }

  function render(root) {
    const current = steps[state.step];
    const isFinal = state.step === "final";

    root.innerHTML = `
      <div class="quiz-card__top">
        <div class="quiz-progress" aria-hidden="true">
          <div class="quiz-progress__bar" style="width: ${isFinal ? 100 : current.progress}%"></div>
        </div>
        <div class="quiz-meta">
          <span>${isFinal ? "Финал" : "Шаг " + (state.history.length + 1)}</span>
          <span>${isFinal ? "Осталось отправить" : "30 секунд до заявки"}</span>
        </div>
      </div>
      ${isFinal ? finalMarkup() : stepMarkup(current)}
      <div class="quiz-actions">
        <button class="quiz-ghost" type="button" data-quiz-back ${state.history.length ? "" : "disabled"}>Назад</button>
        <button class="quiz-ghost" type="button" data-quiz-reset>Начать заново</button>
      </div>
    `;

    bind(root);
  }

  function stepMarkup(step) {
    if (step.input) {
      return `
        <h3 class="quiz-question">${step.question}</h3>
        <form class="quiz-form" data-quiz-input-form>
          <label>
            ${step.input.label}
            <input name="value" autocomplete="off" placeholder="${step.input.placeholder}" required>
          </label>
          <button class="button button--gold" type="submit">Дальше</button>
        </form>
      `;
    }

    return `
      <h3 class="quiz-question">${step.question}</h3>
      <div class="quiz-options">
        ${step.options.map((item) => `
          <button class="quiz-option" type="button" data-quiz-option="${escapeAttr(JSON.stringify(item))}">
            <span class="quiz-option__icon"><img src="assets/icons/${iconMap[item.icon] || iconMap.other}" alt=""></span>
            <strong>${item.title}</strong>
          </button>
        `).join("")}
      </div>
    `;
  }

  function finalMarkup() {
    return `
      <h3 class="quiz-question">Оставьте контакты</h3>
      <div class="quiz-summary">${summaryMarkup()}</div>
      <p class="quiz-note">${estimateText()}</p>
      <form class="quiz-form" data-quiz-final-form>
        <label>
          Имя
          <input name="name" autocomplete="name" placeholder="Например, Антон" required>
        </label>
        <label>
          Телефон
          <input name="phone" autocomplete="tel" placeholder="+7 999 123-45-67" required>
        </label>
        <label>
          Комментарий
          <textarea name="comment" rows="3" placeholder="Когда удобно связаться и что важно учесть"></textarea>
        </label>
        <div class="quiz-final-actions">
          <button class="button button--gold" type="submit"><img class="button-icon" src="assets/icons/whatsapp.svg" alt="">${whatsappButtonText()}</button>
          <a class="button button--light" href="tel:${PHONE}"><img class="button-icon" src="assets/icons/phone.svg" alt="">Позвонить мастеру</a>
        </div>
      </form>
    `;
  }

  function bind(root) {
    root.querySelectorAll("[data-quiz-option]").forEach((button) => {
      button.addEventListener("click", () => {
        const item = JSON.parse(button.dataset.quizOption);
        state.answers[item.key] = item.value;
        state.history.push(state.step);
        state.step = item.next;
        render(root);
      });
    });

    const inputForm = root.querySelector("[data-quiz-input-form]");
    if (inputForm) {
      inputForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const step = steps[state.step];
        const value = new FormData(inputForm).get("value").trim();
        if (!value) return;
        state.answers[step.input.key] = value;
        state.history.push(state.step);
        state.step = step.input.next;
        render(root);
      });
    }

    const finalForm = root.querySelector("[data-quiz-final-form]");
    if (finalForm) {
      finalForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const data = new FormData(finalForm);
        state.answers.name = data.get("name").trim();
        state.answers.phone = data.get("phone").trim();
        state.answers.comment = data.get("comment").trim();
        window.open(whatsappUrl(), "_blank", "noopener");
      });
    }

    root.querySelector("[data-quiz-back]")?.addEventListener("click", () => {
      const previous = state.history.pop();
      if (!previous) return;
      state.step = previous;
      render(root);
    });

    root.querySelector("[data-quiz-reset]")?.addEventListener("click", () => {
      state.step = "need";
      state.history = [];
      state.answers = {};
      render(root);
    });
  }

  function summaryMarkup() {
    return Object.keys(labels)
      .filter((key) => state.answers[key])
      .map((key) => `<div><span>${labels[key]}</span><strong>${state.answers[key]}</strong></div>`)
      .join("");
  }

  function whatsappButtonText() {
    if (state.answers.requestType === "Купить аксессуар") return "Уточнить наличие в WhatsApp";
    return "Отправить заявку в WhatsApp";
  }

  function estimateText() {
    const problem = state.answers.problem;
    const service = state.answers.printService;
    const accessory = state.answers.accessory;

    if (problem === "Разбит экран") return "Ориентир по похожим работам: от 1 990 ₽. Предварительную стоимость уточнит мастер после диагностики.";
    if (problem === "Быстро садится батарея" || problem === "Не заряжается") return "Ориентир по похожим работам: от 1 490 ₽. Предварительную стоимость уточнит мастер после диагностики.";
    if (problem === "Попала вода") return "Ориентир по чистке после воды: от 1 990 ₽. Предварительную стоимость уточнит мастер после диагностики.";
    if (problem === "Нужно перенести данные") return "Ориентир по переносу данных: от 990 ₽. Предварительную стоимость уточнит мастер после диагностики.";
    if (service === "Печать А4" || service === "Копия документа" || service === "Сканирование") return "Ориентир по печати и копиям: от 50 ₽. Итог зависит от количества страниц и формата.";
    if (service === "Фото на документы") return "Ориентир по фото на документы: от 350 ₽. Мастер уточнит детали перед визитом.";
    if (accessory && accessory !== "Наушники" && accessory !== "Другое") return "Ориентир по аксессуарам на сайте: от 290 ₽. Наличие и точную цену уточнит мастер.";
    return "Предварительную стоимость уточнит мастер после диагностики.";
  }

  function whatsappUrl() {
    const lines = [
      "Здравствуйте! Хочу оставить заявку через квиз.",
      "",
      ...Object.keys(labels)
        .filter((key) => state.answers[key])
        .map((key) => `${labels[key]}: ${state.answers[key]}`),
      "",
      estimateText()
    ];

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function escapeAttr(value) {
    return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  }

  function initNav() {
    const nav = document.querySelector("[data-nav]");
    const navToggle = document.querySelector("[data-nav-toggle]");
    if (!nav || !navToggle || navToggle.dataset.quizNavReady) return;

    navToggle.dataset.quizNavReady = "true";
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }
})();
