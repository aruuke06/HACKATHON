const photos = [
  "image/bekzat.png",
  "image/chair1.png",
  "image/chair2.png",
  "image/chair3.png"
];


const main = document.getElementById('mainPhoto');
const thumbsContainer = document.getElementById('thumbsContainer');
const dotsContainer = document.getElementById('dots');

let current = 0;

function renderThumbs() {
  thumbsContainer.innerHTML = '';
  dotsContainer.innerHTML = '';
  photos.forEach((p, i) => {
    const t = document.createElement('img');
    t.src = p;
    if (i === current) t.classList.add('active');
    t.onclick = () => {
      current = i;
      updateMain();
    };
    thumbsContainer.appendChild(t);

    const dot = document.createElement('div');
    dot.className = 'dot' + (i === current ? ' active' : '');
    dot.onclick = () => {
      current = i; updateMain();
    };
    dotsContainer.appendChild(dot);
  });
}

function updateMain() {
  main.src = photos[current];
  Array.from(thumbsContainer.children).forEach((el, idx) => {
    el.classList.toggle('active', idx === current);
  });
  Array.from(dotsContainer.children).forEach((el, idx) => {
    el.classList.toggle('active', idx === current);
  });
}

renderThumbs();

let autoplay = true;
if (autoplay) {
  setInterval(() => {
    current = (current + 1) % photos.length;
    updateMain();
  }, 5000);
}

const shopBtn = document.querySelector(".shop")
shopBtn.addEventListener("click", () => {
  const answer = confirm("Вы точно хотите заказать?");

  if (!answer) {
    alert("Заказ отменён ❌");
  } else {
    alert("Заказ оформлен! 🚚 Скоро приедет ✔️");
  }
});


// АЗАМАТ
const hearts = document.querySelectorAll(".favorite");

hearts.forEach(h => {
  h.addEventListener("click", () => {
    h.classList.toggle("active");
    h.textContent = h.classList.contains("active") ? "❤️" : "♡";
  });
});

// АРУУКЕ

(function () {
  const tabs = document.querySelectorAll('.wolf-tab');
  const contents = document.querySelectorAll('.fox-content');
  const underline = document.querySelector('.panda-underline');

  function moveTo(el) {
    const parent = el.parentElement;
    const r = el.getBoundingClientRect();
    const pr = parent.getBoundingClientRect();
    const left = r.left - pr.left;
    underline.style.width = r.width + 'px';
    underline.style.transform = 'translateX(' + left + 'px)';
  }

  window.addEventListener('load', () => {
    const active = document.querySelector('.wolf-tab.active') || tabs[0];
    moveTo(active);
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false') });
      tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');

      contents.forEach(c => {
        c.classList.remove('active'); c.setAttribute('aria-hidden', 'true');
        if (c.id === tab.dataset.target) { c.classList.add('active'); c.setAttribute('aria-hidden', 'false'); }
      });

      moveTo(tab);

      const dots = document.querySelectorAll('.beet-dot');
      const idx = Array.from(tabs).indexOf(tab);
      dots.forEach(d => d.classList.remove('active'));
      if (dots[idx]) dots[idx].classList.add('active');
    });

    tab.addEventListener('mouseenter', () => moveTo(tab));
    tab.addEventListener('mouseleave', () => {
      const active = document.querySelector('.wolf-tab.active') || tabs[0];
      moveTo(active);
    });
  });
})();

(function () {
  document.querySelectorAll('.bear-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const overlay = card.querySelector('.swan-overlay');
      if (overlay) overlay.style.pointerEvents = 'all';
    });
    card.addEventListener('mouseleave', () => {
      const overlay = card.querySelector('.swan-overlay');
      if (overlay) overlay.style.pointerEvents = 'none';
    });
  });
})();


(function () {
  const cartBtn = document.getElementById('cartBtn');
  const countEl = document.getElementById('cartCount');
  let count = 0;

  document.querySelectorAll('.otter-btn.add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      count++;
      countEl.textContent = count;

      btn.animate([{ transform: 'translateY(-6px) scale(0.98)' }, { transform: 'none' }], { duration: 220 });
    });
  });


  document.querySelectorAll('.cat-like, .otter-btn:not(.add)').forEach(b => {
    b.addEventListener('click', (e) => {

      if (b.classList.contains('liked')) { b.classList.remove('liked'); b.style.background = '#fff' }
      else { b.classList.add('liked'); b.style.background = 'linear-gradient(90deg,var(--accent),#3fd274)'; b.style.color = '#fff' }
    });
  });

  cartBtn.addEventListener('click', () => {
    alert('Items in cart: ' + count);
  });
})();

(function () {
  const modal = document.getElementById('previewModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');
  const modalAdd = document.getElementById('modalAdd');

  document.querySelectorAll('.cat-view, .otter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {

      if (btn.classList.contains('cat-view') || btn.textContent === '🔍' || btn.title === 'Preview') {
        const card = btn.closest('.bear-card');
        const img = card.querySelector('.elk-thumb').src;
        const title = card.querySelector('.sheep-title').textContent || 'Product preview';
        modalImg.src = img;
        modalTitle.textContent = title;
        modalDesc.textContent = 'Короткое описание товара — стиль, материал, цвет. Цена и характеристики.';
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
      }
    });
  });

  modalClose.addEventListener('click', () => { modal.style.display = 'none'; modal.setAttribute('aria-hidden', 'true') });
  modal.addEventListener('click', (e) => { if (e.target === modal) { modal.style.display = 'none'; modal.setAttribute('aria-hidden', 'true') } });
  modalAdd.addEventListener('click', () => {
    const c = document.getElementById('cartCount'); c.textContent = Number(c.textContent) + 1;
    alert('Added to cart!');
  });
})();

(function () {
  function pad(n) { return n < 10 ? '0' + n : n; }
  const now = Date.now();
  const end1 = now + 1000 * 60 * 60 * 24 * 2;
  const end2 = now + 1000 * 60 * 60 * 1;

  const timers = document.querySelectorAll('.alpaca-timer');
  if (timers[0]) timers[0].dataset.endtime = end1;
  if (timers[1]) timers[1].dataset.endtime = end2;

  function update() {
    timers.forEach(t => {
      const et = Number(t.dataset.endtime) || (Date.now() + 1000 * 60 * 60 * 24);
      const diff = Math.max(0, et - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      t.querySelector('.days').textContent = pad(days);
      t.querySelector('.hours').textContent = pad(hours);
      t.querySelector('.mins').textContent = pad(mins);
      t.querySelector('.secs').textContent = pad(secs);
    });
  }
  update();
  setInterval(update, 1000);
})();

(function () {
  const tabs = document.querySelectorAll('.wolf-tab');
  tabs.forEach((t, i) => {
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') tabs[(i + 1) % tabs.length].focus();
      if (e.key === 'ArrowLeft') tabs[(i - 1 + tabs.length) % tabs.length].focus();
      if (e.key === 'Enter' || e.key === ' ') t.click();
    });
  });
})();

(function () { document.querySelectorAll('.swan-overlay').forEach(o => o.style.pointerEvents = 'none'); })();


// Footer elements fade-in on scroll
window.addEventListener("scroll", function () {
  const footer = document.querySelector(".footer");
  const position = footer.getBoundingClientRect().top;
  const screen = window.innerHeight;

  if (position < screen - 50) {
    footer.style.opacity = "1";
    footer.style.transform = "translateY(0)";
  }
});


// Селекторы кнопок
    const allProducts = document.querySelector(".span");
    const bestSellers = document.querySelectorAll(".best")[0];
    const newArrivals = document.querySelectorAll(".best")[1];
    const todaysDeals = document.querySelectorAll(".best")[2];

    // Все карточки
    const cards = document.querySelectorAll(".mini");


    // Функция фильтрации
    function filterCards(type) {
        cards.forEach(card => {
            let tag = card.querySelector("p");

            if (type === "all") {
                card.parentElement.style.display = "block";
            } 
            else if (tag && tag.textContent.toLowerCase().includes(type)) {
                card.parentElement.style.display = "block";
            } 
            else {
                card.parentElement.style.display = "none";
            }
        });
    }


    // Клики + alert
    allProducts.addEventListener("click", () => {
        alert("Showing all products...");
        filterCards("all");
    });

    bestSellers.addEventListener("click", () => {
        alert("Showing best sellers...");
        filterCards("sale");       // Best sellers = Sale
    });

    newArrivals.addEventListener("click", () => {
        alert("Showing new arrivals...");
        filterCards("new");
    });

    todaysDeals.addEventListener("click", () => {
        alert("Showing today's deals...");
        filterCards("%"); // скидки
    });


    // Пагинация
    const nextPage = document.querySelector(".nexo");
    const arrowLeft = document.querySelectorAll(".arrow")[0];
    const arrowRight = document.querySelectorAll(".arrow")[1];

    nextPage.addEventListener("click", () => {
        alert("Loading next page...");
    });

    arrowLeft.addEventListener("click", () => {
        alert("Previous page");
    });

    arrowRight.addEventListener("click", () => {
        alert("Next page");
    });