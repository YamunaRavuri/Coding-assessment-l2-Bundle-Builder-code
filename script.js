const PRODUCTS = [
  { id: "1", name: "Tie-Dye Lounge Set", price: 150, img: "assets/product-1.jpg" },
  { id: "2", name: "Sunburst Tracksuit", price: 150, img: "assets/product-2.jpg" },
  { id: "3", name: "Retro Red Streetwear", price: 150, img: "assets/product-3.jpg" },
  { id: "4", name: "Urban Sportwear Combo", price: 150, img: "assets/product-4.jpg" },
  { id: "5", name: "Oversized Knit & Coat", price: 150, img: "assets/product-5.jpg" },
  { id: "6", name: "Chic Monochrome Blazer", price: 150, img: "assets/product-6.jpg" }
];

const DISCOUNT_PERCENT = 30;
const MIN_ITEMS_FOR_DISCOUNT = 3;
const cart = new Map();

const productCards = document.querySelectorAll('.product-card');
const bundleList = document.querySelector('.bundle-list');
const discountAmountEl = document.querySelector('.discount-amount');
const subtotalAmountEl = document.querySelector('.subtotal-amount');
const checkoutBtn = document.querySelector('.checkout-btn');
const progressBar = document.querySelector('.progress-bar');

function formatPrice(val) {
  return '$' + val.toFixed(2);
}

function renderSidebar() {
  bundleList.innerHTML = "";
  let total = 0;
  let totalQty = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    totalQty += item.qty;
    const li = document.createElement('li');

    const img = document.createElement('img');
    img.src = item.img;
    img.className = "img-col";
    img.alt = item.name;

    const infoBlock = document.createElement('div');
    infoBlock.className = "bundle-info-block";

    const nameTitle = document.createElement('div');
    nameTitle.className = "bundle-title";
    nameTitle.textContent = item.name;

    const priceLabel = document.createElement('div');
    priceLabel.className = "bundle-price";
    priceLabel.textContent = formatPrice(item.price);

    const qtyDiv = document.createElement('div');
    qtyDiv.className = "qty-stepper";
    const minusBtn = document.createElement('button');
    minusBtn.className = 'qty-btn';
    minusBtn.textContent = "–";
    minusBtn.addEventListener('click', () => {
      if (item.qty > 1) {
        item.qty--;
        cart.set(item.id, {...item});
        renderSidebar();
      }
    });
    const qtyVal = document.createElement('span');
    qtyVal.className = "qty-value";
    qtyVal.textContent = item.qty;
    const plusBtn = document.createElement('button');
    plusBtn.className = 'qty-btn';
    plusBtn.textContent = "+";
    plusBtn.addEventListener('click', () => {
      item.qty++;
      cart.set(item.id, {...item});
      renderSidebar();
    });
    qtyDiv.appendChild(minusBtn);
    qtyDiv.appendChild(qtyVal);
    qtyDiv.appendChild(plusBtn);

    infoBlock.appendChild(nameTitle);
    infoBlock.appendChild(priceLabel);
    infoBlock.appendChild(qtyDiv);

    const removeBtn = document.createElement('button');
    removeBtn.className = "remove-btn";
    removeBtn.title = "Remove";
    removeBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#666666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6l-2 14H7L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
        <path d="M9 6V4h6v2"></path>
      </svg>`;
    removeBtn.addEventListener('click', () => {
      cart.delete(item.id);
      document.querySelectorAll(`.product-card[data-id="${item.id}"] .toggle-btn`).forEach(btn => {
        btn.classList.remove('selected');
        btn.children[0].textContent = "Add to Bundle";
        btn.children[1].textContent = "+";
        btn.setAttribute('aria-pressed', 'false');
      });
      renderSidebar();
    });
    li.appendChild(img);
    li.appendChild(infoBlock);
    li.appendChild(removeBtn);
    bundleList.appendChild(li);
  });

  progressBar.style.width = Math.min((totalQty / MIN_ITEMS_FOR_DISCOUNT) * 100, 100) + "%";

  let discountAmount = 0;
  if (totalQty >= MIN_ITEMS_FOR_DISCOUNT) {
    discountAmount = total * (DISCOUNT_PERCENT / 100);
    discountAmountEl.textContent = "- " + formatPrice(discountAmount) + " (" + DISCOUNT_PERCENT + "%)";
    checkoutBtn.disabled = false;
  } else {
    discountAmountEl.textContent = "-";
    checkoutBtn.disabled = true;
  }
  subtotalAmountEl.textContent = formatPrice(total - discountAmount);

  if (cart.size === 0) {
    bundleList.innerHTML = '<li style="color:#999;font-size:1rem">No products yet.</li>';
    progressBar.style.width = "0%";
    discountAmountEl.textContent = "-";
    subtotalAmountEl.textContent = formatPrice(0);
    checkoutBtn.disabled = true;
  }
}

productCards.forEach(card => {
  const btn = card.querySelector('.toggle-btn');
  const icon = btn.querySelector('.icon');
  const name = card.dataset.name;
  const id = card.dataset.id;
  const price = parseFloat(card.dataset.price);
  const img = card.dataset.img;
  btn.addEventListener('click', () => {
    if (!cart.has(id)) {
      cart.set(id, { id, name, price, img, qty: 1 });
      btn.classList.add('selected');
      btn.children[0].textContent = "Added to Bundle";
      icon.textContent = "✔";
      btn.setAttribute('aria-pressed', 'true');
    } else {
      cart.delete(id);
      btn.classList.remove('selected');
      btn.children[0].textContent = "Add to Bundle";
      icon.textContent = "+";
      btn.setAttribute('aria-pressed', 'false');
    }
    renderSidebar();
  });
});

checkoutBtn.addEventListener('click', () => {
  const bundle = [...cart.values()];
  alert("Bundle added to cart!\nCheck the console for details.");
  console.log("Bundle added to cart:", bundle);
});

renderSidebar();
