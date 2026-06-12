/* =========================================
   نوفا ستور - ملف الجافاسكريبت
   تطوير: Youssef Amr
========================================= */

// قائمة المنتجات
var productsList = [
  {
    id: 1,
    name: "سماعة بلوتوث لاسلكية",
    category: "audio",
    icon: "🎧",
    price: 450,
    oldPrice: 600,
    desc: "صوت نقي وبطارية تدوم طويلًا مع تصميم مريح للأذن.",
    tag: "خصم"
  },
  {
    id: 2,
    name: "ساعة ذكية رياضية",
    category: "electronics",
    icon: "⌚",
    price: 1200,
    oldPrice: null,
    desc: "تتبع النشاط اليومي ومعدل ضربات القلب بدقة عالية.",
    tag: "جديد"
  },
  {
    id: 3,
    name: "حافظة جوال مقاومة للصدمات",
    category: "accessories",
    icon: "📱",
    price: 90,
    oldPrice: 130,
    desc: "حماية كاملة للجهاز مع تصميم أنيق وخفيف الوزن.",
    tag: "خصم"
  },
  {
    id: 4,
    name: "شاحن سريع متعدد المنافذ",
    category: "accessories",
    icon: "🔌",
    price: 250,
    oldPrice: null,
    desc: "شحن سريع لعدة أجهزة في نفس الوقت بأمان كامل.",
    tag: null
  },
  {
    id: 5,
    name: "سماعات أذن لاسلكية صغيرة",
    category: "audio",
    icon: "🎵",
    price: 680,
    oldPrice: 850,
    desc: "تصميم مريح وعزل ممتاز للصوت مع جودة استثنائية.",
    tag: "خصم"
  },
  {
    id: 6,
    name: "كاميرا ويب فل HD",
    category: "electronics",
    icon: "📷",
    price: 540,
    oldPrice: null,
    desc: "مناسبة للاجتماعات والبث المباشر بجودة عالية.",
    tag: "جديد"
  },
  {
    id: 7,
    name: "حقيبة ظهر مقاومة للماء",
    category: "accessories",
    icon: "🎒",
    price: 380,
    oldPrice: 470,
    desc: "تتسع للابتوب والأدوات الشخصية مع تصميم عصري.",
    tag: "خصم"
  },
  {
    id: 8,
    name: "مكبر صوت بلوتوث محمول",
    category: "audio",
    icon: "🔊",
    price: 320,
    oldPrice: null,
    desc: "صوت قوي وواضح يناسب الرحلات والتجمعات.",
    tag: null
  }
];

// عربة التسوق
var cart = [];

// عناصر DOM
var productsGrid = document.getElementById("productsGrid");
var cartBtn = document.getElementById("cartBtn");
var cartDrawer = document.getElementById("cartDrawer");
var cartOverlay = document.getElementById("cartOverlay");
var closeCart = document.getElementById("closeCart");
var cartItemsBox = document.getElementById("cartItems");
var cartCount = document.getElementById("cartCount");
var cartTotal = document.getElementById("cartTotal");
var menuToggle = document.getElementById("menuToggle");
var mainNav = document.getElementById("mainNav");
var filterBtns = document.querySelectorAll(".filter-btn");

// عرض المنتجات
function renderProducts(filter){
  productsGrid.innerHTML = "";

  var filtered = productsList.filter(function(item){
    return filter === "all" || item.category === filter;
  });

  filtered.forEach(function(item){
    var card = document.createElement("div");
    card.className = "product-card";

    var tagHtml = item.tag ? '<span class="product-tag">' + item.tag + '</span>' : "";
    var oldPriceHtml = item.oldPrice ? '<span class="price-old">' + item.oldPrice + ' ج.م</span>' : "";

    card.innerHTML =
      '<div class="product-img">' + item.icon + tagHtml + '</div>' +
      '<div class="product-info">' +
        '<h3>' + item.name + '</h3>' +
        '<p>' + item.desc + '</p>' +
        '<div class="product-price-row">' +
          '<div>' + oldPriceHtml + '<span class="price">' + item.price + ' ج.م</span></div>' +
          '<button class="add-cart-btn" data-id="' + item.id + '">أضف للعربة</button>' +
        '</div>' +
      '</div>';

    productsGrid.appendChild(card);
  });

  // ربط أزرار الإضافة للعربة
  var addButtons = productsGrid.querySelectorAll(".add-cart-btn");
  addButtons.forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = parseInt(btn.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

// إضافة منتج للعربة
function addToCart(id){
  var product = productsList.find(function(p){ return p.id === id; });
  if(!product) return;

  var existing = cart.find(function(c){ return c.id === id; });
  if(existing){
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      icon: product.icon,
      qty: 1
    });
  }

  updateCartUI();
  openCart();
}

// حذف منتج من العربة
function removeFromCart(id){
  cart = cart.filter(function(c){ return c.id !== id; });
  updateCartUI();
}

// تحديث واجهة العربة
function updateCartUI(){
  var totalItems = cart.reduce(function(sum, item){ return sum + item.qty; }, 0);
  var totalPrice = cart.reduce(function(sum, item){ return sum + (item.price * item.qty); }, 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = totalPrice + " ج.م";

  if(cart.length === 0){
    cartItemsBox.innerHTML = '<p class="empty-cart">العربة فارغة حاليًا</p>';
    return;
  }

  cartItemsBox.innerHTML = "";
  cart.forEach(function(item){
    var row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      '<div class="cart-item-img">' + item.icon + '</div>' +
      '<div class="cart-item-info">' +
        '<h4>' + item.name + '</h4>' +
        '<span>' + item.qty + ' × ' + item.price + ' ج.م</span>' +
      '</div>' +
      '<button class="cart-item-remove" data-id="' + item.id + '">✕</button>';
    cartItemsBox.appendChild(row);
  });

  var removeButtons = cartItemsBox.querySelectorAll(".cart-item-remove");
  removeButtons.forEach(function(btn){
    btn.addEventListener("click", function(){
      var id = parseInt(btn.getAttribute("data-id"));
      removeFromCart(id);
    });
  });
}

// فتح وإغلاق العربة
function openCart(){
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}
function closeCartFn(){
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartFn);
cartOverlay.addEventListener("click", closeCartFn);

// قائمة الموبايل
menuToggle.addEventListener("click", function(){
  mainNav.classList.toggle("active");
});

// إغلاق القائمة عند الضغط على رابط
mainNav.querySelectorAll("a").forEach(function(link){
  link.addEventListener("click", function(){
    mainNav.classList.remove("active");
  });
});

// فلترة المنتجات
filterBtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    filterBtns.forEach(function(b){ b.classList.remove("active"); });
    btn.classList.add("active");
    var filter = btn.getAttribute("data-filter");
    renderProducts(filter);
  });
});

// نموذج النشرة البريدية
var newsletterForm = document.getElementById("newsletterForm");
var formMsg = document.getElementById("formMsg");
if(newsletterForm){
  newsletterForm.addEventListener("submit", function(e){
    e.preventDefault();
    formMsg.textContent = "تم تسجيل اشتراكك بنجاح، شكرًا لك!";
    newsletterForm.reset();
  });
}

// نموذج التواصل
var contactForm = document.getElementById("contactForm");
var contactMsg = document.getElementById("contactMsg");
if(contactForm){
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();
    contactMsg.textContent = "تم استلام رسالتك، سيتم الرد عليك في أقرب وقت ممكن.";
    contactForm.reset();
  });
}

// عرض المنتجات عند التحميل
renderProducts("all");
