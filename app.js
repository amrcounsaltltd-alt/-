const CONFIG = {
  serviceName: "Студия ремонта",
  orderEmail: "Bogdan2023@inbox.ru",
  phone: "+79150385474",
  whatsapp: "79150385474",
  mapsUrl: "https://yandex.ru/maps/org/studiya_remonta/223402604458/",
  apiEndpoint: ""
};

const products = [
  {
    id: "display",
    category: "repair",
    icon: "display-repair.svg",
    type: "Ремонт",
    name: "Замена дисплея",
    desc: "Аккуратная замена экрана на смартфонах популярных брендов.",
    price: 1990,
    isFrom: true
  },
  {
    id: "battery",
    category: "repair",
    icon: "battery.svg",
    type: "Ремонт",
    name: "Замена аккумулятора",
    desc: "Если телефон быстро садится, выключается или плохо держит заряд.",
    price: 1490,
    isFrom: true
  },
  {
    id: "charge-port",
    category: "repair",
    icon: "charging-port.svg",
    type: "Ремонт",
    name: "Замена разъема зарядки",
    desc: "Ремонтируем проблемы с зарядкой, кабелем и подключением.",
    price: 1490,
    isFrom: true
  },
  {
    id: "water-cleaning",
    category: "repair",
    icon: "water-damage.svg",
    type: "Ремонт",
    name: "Чистка после воды",
    desc: "Диагностика, чистка платы и восстановление после попадания влаги.",
    price: 1990,
    isFrom: true
  },
  {
    id: "laptop-repair",
    category: "repair",
    icon: "laptop-repair.svg",
    type: "Ноутбуки",
    name: "Ремонт ноутбуков",
    desc: "Диагностика, чистка, замена комплектующих, настройка системы.",
    price: 1500,
    isFrom: true
  },
  {
    id: "laptop-cleaning",
    category: "repair",
    icon: "thermal-cleaning.svg",
    type: "Ноутбуки",
    name: "Чистка ноутбука с заменой термопасты",
    desc: "Помогаем снизить нагрев, шум и зависания.",
    price: 2990,
    isFrom: true
  },
  {
    id: "film-base",
    category: "protection",
    icon: "film.svg",
    type: "Пленки",
    name: "Защитная пленка глянцевая / матовая",
    desc: "Аккуратная установка на телефон, часы, планшет и другую технику.",
    price: 490
  },
  {
    id: "film-privacy",
    category: "protection",
    icon: "privacy-film.svg",
    type: "Пленки",
    name: "Защитная пленка антишпион глянцевая",
    desc: "Скрывает содержимое экрана от взгляда сбоку.",
    price: 790
  },
  {
    id: "film-vip",
    category: "protection",
    icon: "vip-film.svg",
    type: "Пленки",
    name: "Защитная пленка VIP глянцевая",
    desc: "Восстанавливает мелкие царапины, защищает от влаги и ударов.",
    price: 990
  },
  {
    id: "supglass",
    category: "protection",
    icon: "glass.svg",
    type: "Стекла",
    name: "Защитное стекло SupGlass",
    desc: "Прочное стекло для защиты экрана от царапин и ударов.",
    price: 990
  },
  {
    id: "data-transfer",
    category: "repair",
    icon: "data-transfer.svg",
    type: "Сервис",
    name: "Перенос данных",
    desc: "Перенесем фото, контакты, мессенджеры и важные файлы.",
    price: 990,
    isFrom: true
  },
  {
    id: "photo-docs",
    category: "print",
    icon: "documents-photo.svg",
    type: "Фото",
    name: "Фото на документы",
    desc: "Фото для документов с подготовкой к печати.",
    price: 350,
    isFrom: true
  },
  {
    id: "print-a4",
    category: "print",
    icon: "print-copy.svg",
    type: "Печать",
    name: "Печать А4 черно-белая",
    desc: "Печать документов. От 25 страниц - 40 ₽, от 50 страниц - 30 ₽.",
    price: 50
  },
  {
    id: "copycenter",
    category: "print",
    icon: "print-copy.svg",
    type: "Копицентр",
    name: "Печать, сканирование и копии",
    desc: "Печать, сканирование и копии документов.",
    price: 50,
    isFrom: true
  },
  {
    id: "cables",
    category: "accessory",
    icon: "cable.svg",
    type: "Аксессуары",
    name: "Кабели",
    desc: "Кабели для телефонов, планшетов и другой техники.",
    price: 290,
    isFrom: true
  },
  {
    id: "chargers",
    category: "accessory",
    icon: "charger.svg",
    type: "Аксессуары",
    name: "Зарядки",
    desc: "Блоки питания и зарядные устройства. Наличие уточняется.",
    price: 290,
    isFrom: true
  },
  {
    id: "cases",
    category: "accessory",
    icon: "case.svg",
    type: "Аксессуары",
    name: "Чехлы",
    desc: "Чехлы для популярных моделей телефонов.",
    price: 290,
    isFrom: true
  },
  {
    id: "headphones",
    category: "accessory",
    icon: "headphones.svg",
    type: "Аксессуары",
    name: "Наушники",
    desc: "Проводные и беспроводные наушники. Наличие уточняется.",
    price: null
  },
  {
    id: "phone-accessories",
    category: "accessory",
    icon: "phone-accessories.svg",
    type: "Аксессуары",
    name: "Аксессуары для телефонов",
    desc: "Кабели, зарядки, стекла, пленки, чехлы и другие аксессуары.",
    price: 290,
    isFrom: true
  },
  {
    id: "laptop-accessories",
    category: "accessory",
    icon: "laptop-accessories.svg",
    type: "Аксессуары",
    name: "Аксессуары для ноутбуков",
    desc: "Полезные аксессуары для ноутбуков. Цена и наличие уточняются.",
    price: null
  }
];

const state = {
  cart: loadCart(),
  activeFilter: "all"
};

const money = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0
});

const productGrid = document.querySelector("[data-product-grid]");
const productTemplate = document.querySelector("#product-template");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartEmpty = document.querySelector("[data-cart-empty]");
const cartCount = document.querySelector("[data-cart-count]");
const cartTotal = document.querySelector("[data-cart-total]");
const orderForm = document.querySelector("[data-order-form]");
const formNote = document.querySelector("[data-form-note]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");

renderProducts();
renderCart();
bindEvents();
setupAnimations();

function bindEvents() {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      renderProducts();
    });
  });

  document.querySelectorAll("[data-open-cart]").forEach((button) => {
    button.addEventListener("click", openCart);
  });

  document.querySelectorAll("[data-add-item]").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.addItem));
  });

  document.querySelector("[data-close-cart]").addEventListener("click", closeCart);
  cartDrawer.addEventListener("click", (event) => {
    if (event.target === cartDrawer) closeCart();
  });

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });

  orderForm.addEventListener("submit", handleOrderSubmit);

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });
}

function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = "";

  products
    .filter((product) => state.activeFilter === "all" || product.category === state.activeFilter)
    .forEach((product) => {
      const node = productTemplate.content.firstElementChild.cloneNode(true);
      node.dataset.category = product.category;
      const icon = node.querySelector(".product-card__icon");
      icon.innerHTML = `<img class="icon catalog-icon" src="assets/icons/${product.icon}" alt="">`;
      node.querySelector(".product-card__type").textContent = product.type;
      node.querySelector("h3").textContent = product.name;
      node.querySelector(".product-card__desc").textContent = product.desc;
      node.querySelector("strong").textContent = priceLabel(product);

      const button = node.querySelector("button");
      button.addEventListener("click", () => addToCart(product.id));
      productGrid.append(node);
    });

  setupAnimations();
}

function addToCart(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }

  persistCart();
  renderCart();
  openCart();
}

function updateQty(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }

  persistCart();
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  state.cart.forEach((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return;

    if (typeof product.price === "number") total += product.price * item.qty;
    count += item.qty;

    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <h3>${product.name}</h3>
        <p>${priceLabel(product)} · ${product.type}</p>
      </div>
      <div class="qty-control" aria-label="Количество: ${product.name}">
        <button type="button" aria-label="Уменьшить">−</button>
        <strong>${item.qty}</strong>
        <button type="button" aria-label="Увеличить">+</button>
      </div>
    `;

    const [minus, plus] = row.querySelectorAll("button");
    minus.addEventListener("click", () => updateQty(product.id, -1));
    plus.addEventListener("click", () => updateQty(product.id, 1));
    cartItems.append(row);
  });

  cartEmpty.hidden = state.cart.length > 0;
  cartCount.textContent = String(count);
  cartTotal.textContent = total ? `от ${money.format(total)}` : "цена уточняется";
}

async function handleOrderSubmit(event) {
  event.preventDefault();

  if (state.cart.length === 0) {
    formNote.textContent = "Сначала добавьте хотя бы одну услугу или товар.";
    openCart();
    return;
  }

  const formData = new FormData(orderForm);
  const payload = {
    name: formData.get("name").trim(),
    phone: formData.get("phone").trim(),
    device: formData.get("device").trim(),
    comment: formData.get("comment").trim(),
    items: state.cart.map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      return {
        name: product.name,
        qty: item.qty,
        price: priceLabel(product)
      };
    }),
    total: cartTotal.textContent
  };

  if (CONFIG.apiEndpoint) {
    try {
      const response = await fetch(CONFIG.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`Order endpoint returned ${response.status}`);
      completeOrder("Заявка отправлена. Мы скоро свяжемся с клиентом.");
      return;
    } catch (error) {
      formNote.textContent = "Не удалось отправить через сервер. Открою WhatsApp с заявкой.";
    }
  }

  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(formatOrder(payload))}`, "_blank", "noopener");
  completeOrder("Заявка собрана и открыта в WhatsApp. Проверьте текст и нажмите отправку.", false);
}

function priceLabel(product) {
  if (typeof product.price !== "number") return "цена уточняется";
  return `${product.isFrom ? "от " : ""}${money.format(product.price)}`;
}

function formatOrder(payload) {
  const lines = [
    `Имя: ${payload.name}`,
    `Телефон: ${payload.phone}`,
    `Устройство / услуга: ${payload.device || "не указано"}`,
    "",
    "Позиции:"
  ];

  payload.items.forEach((item) => {
    lines.push(`- ${item.name}: ${item.qty} шт. · ${item.price}`);
  });

  lines.push(
    "",
    `Итого: ${payload.total}`,
    "",
    `Комментарий: ${payload.comment || "нет"}`,
    "",
    `WhatsApp: https://wa.me/${CONFIG.whatsapp}`,
    `Яндекс Карты: ${CONFIG.mapsUrl}`
  );

  return lines.join("\n");
}

function completeOrder(message, shouldClear = true) {
  formNote.textContent = message;
  if (!shouldClear) return;
  state.cart = [];
  persistCart();
  renderCart();
  orderForm.reset();
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("repairCart")) || [];
  } catch (error) {
    return [];
  }
}

function persistCart() {
  localStorage.setItem("repairCart", JSON.stringify(state.cart));
}

function setupAnimations() {
  const elements = document.querySelectorAll(
    ".quick-strip, .assortment-promo, .section__heading, .service-card, .product-card, .why-grid article, .review-grid article, .faq details, .contact-copy, .map-card, .hero-panel, .catalog-hero, .catalog-hero__card, .catalog-cta"
  );

  elements.forEach((element, index) => {
    if (!element.hasAttribute("data-animate")) {
      element.setAttribute("data-animate", "");
      element.style.setProperty("--stagger", `${Math.min(index % 8, 7) * 55}ms`);
    }
  });

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((element) => {
    if (!element.classList.contains("is-visible")) observer.observe(element);
  });
}
