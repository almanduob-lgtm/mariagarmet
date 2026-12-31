const WHATSAPP_NUMBER = "";

const products = [
  {
    id: 1,
    name: "صندوق اللمسة الذهبية",
    category: "صناديق هدايا",
    filter: "gifts",
    description: "مجموعة هدية أنيقة بتفاصيل ذهبية وتغليف فاخر.",
    price: 180,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "شمعة الروائح الدافئة",
    category: "ديكور المنزل",
    filter: "home",
    description: "شمعة برائحة دافئة في وعاء فاخر يناسب الزوايا الهادئة.",
    price: 95,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "باقة ذكرى جميلة",
    category: "المناسبات",
    filter: "occasion",
    description: "تنسيق هدايا صغير يعبر عن المشاعر بأناقة وبساطة.",
    price: 125,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "طقم تنسيق المنزل",
    category: "ديكور المنزل",
    filter: "home",
    description: "قطع ديكور متناغمة تمنح المساحة لمسة راقية ودافئة.",
    price: 210,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "هدية الألوان الهادئة",
    category: "صناديق هدايا",
    filter: "gifts",
    description: "اختيار هادئ بتغليف عصري يناسب الاحتفالات والتهنئة.",
    price: 145,
    image: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "زهرية الحكاية",
    category: "ديكور المنزل",
    filter: "home",
    description: "زهرية بتصميم فني تكمل ديكور المنزل ويمنحها حضورًا خاصًا.",
    price: 155,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "مراسم خاصة",
    category: "المناسبات",
    filter: "occasion",
    description: "طقم فاخر مصمم لإهداءات المناسبات والضيوف المميزين.",
    price: 320,
    image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "صندوق الاكتشاف",
    category: "صناديق هدايا",
    filter: "gifts",
    description: "مجموعة من المنتجات المختارة بعناية لتفاجئ من تحب.",
    price: 260,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=700&q=85"
  }
];

let cart = JSON.parse(localStorage.getItem("maria-garmet-cart") || "[]");

const grid = document.querySelector("#product-grid");
const cartDrawer = document.querySelector(".cart-drawer");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");
const cartTotal = document.querySelector(".cart-total");

function renderProducts(filter = "all") {
  const visible = filter === "all" ? products : products.filter((product) => product.filter === filter);
  if (!visible.length) {
    grid.innerHTML = '<div class="empty-products">لا توجد منتجات في هذا التصنيف حاليًا.</div>';
    return;
  }
  grid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">اختيار مميز</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${product.price} <small>ر.ق</small></span>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="إضافة ${product.name} للسلة">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("maria-garmet-cart", JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  saveCart();
  openCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
  if (!cart.length) {
    cartItems.innerHTML = '<div class="empty-cart">سلة المشتريات فارغة حاليًا.</div>';
    cartTotal.textContent = "0";
    return;
  }
  let total = 0;
  cartItems.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    total += product.price * item.quantity;
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <strong>${product.name}</strong>
          <small>${product.price} ر.ق</small>
        </div>
        <div class="quantity">
          <button type="button" data-decrease="${item.id}" aria-label="إنقاص الكمية">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-increase="${item.id}" aria-label="زيادة الكمية">+</button>
        </div>
      </div>
    `;
  }).join("");
  cartTotal.textContent = total;
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

cartItems.addEventListener("click", (event) => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  if (increase) {
    const item = cart.find((entry) => entry.id === Number(increase.dataset.increase));
    item.quantity += 1;
    saveCart();
  }
  if (decrease) {
    const id = Number(decrease.dataset.decrease);
    const item = cart.find((entry) => entry.id === id);
    item.quantity -= 1;
    if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
    saveCart();
  }
});

document.querySelectorAll("[data-open-cart]").forEach((button) => button.addEventListener("click", openCart));
document.querySelectorAll("[data-close-cart]").forEach((button) => button.addEventListener("click", closeCart));

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => document.querySelector(".main-nav").classList.remove("open"));
});

document.querySelector(".checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!cart.length) {
    alert("السلة فارغة. أضف منتجًا أولًا.");
    return;
  }
  if (!WHATSAPP_NUMBER) {
    alert("يرجى إضافة رقم واتساب الشركة في ملف script.js قبل تفعيل إرسال الطلبات.");
    return;
  }
  const form = new FormData(event.currentTarget);
  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `- ${product.name} × ${item.quantity} = ${product.price * item.quantity} ر.ق`;
  });
  const total = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  const message = [
    "مرحبًا، أود تأكيد الطلب التالي:",
    "",
    ...lines,
    "",
    `الإجمالي: ${total} ر.ق`,
    "",
    "بيانات العميل:",
    `الاسم: ${form.get("name")}`,
    `رقم الجوال: ${form.get("phone")}`,
    `العنوان: ${form.get("address")}`,
    `ملاحظات: ${form.get("notes") || "لا توجد"}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.querySelectorAll("[data-contact-whatsapp]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!WHATSAPP_NUMBER) {
      alert("يرجى إضافة رقم واتساب الشركة في ملف script.js.");
      return;
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank", "noopener");
  });
});

renderProducts();
renderCart();
