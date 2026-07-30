/* =========================================================================
   Niels Store — frontend shop activity with a polished layout.
   -------------------------------------------------------------------------
   Product cards and cart behavior follow the original requirements.
   ========================================================================= */

const products = [
  {
    name: 'Caramel Scones',
    price: 42,
    image: 'https://images.unsplash.com/photo-1516685304081-de7947d419d9?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Spiced Chai',
    price: 28,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Berry Jam Jar',
    price: 54,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Honey Almond Mix',
    price: 35,
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=80'
  }
];

const cart = [];

const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const itemCount = document.getElementById('item-count');
const totalLabel = document.getElementById('total-label');
const imageGallery = document.getElementById('image-gallery');

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';

  card.innerHTML = `
    <img class="product-image" src="${product.image}" alt="${product.name}" />
    <div class="product-meta">
      <div>
        <h3>${product.name}</h3>
        <span>₱${product.price}</span>
      </div>
      <button type="button">Add</button>
    </div>
  `;

  const button = card.querySelector('button');
  button.addEventListener('click', () => addToCart(product));

  return card;
}

function renderProducts() {
  productList.innerHTML = '';
  for (let index = 0; index < products.length; index += 1) {
    const card = createProductCard(products[index]);
    productList.appendChild(card);
  }
}

function createImageCard(product) {
  const card = document.createElement('article');
  card.className = 'image-card';

  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="product-meta">
      <div>${product.name}</div>
      <button type="button">Add to Cart</button>
    </div>
  `;

  const button = card.querySelector('button');
  button.addEventListener('click', () => addToCart(product));

  return card;
}

function renderGallery() {
  imageGallery.innerHTML = '';
  for (let index = 0; index < products.length; index += 1) {
    const imageCard = createImageCard(products[index]);
    imageGallery.appendChild(imageCard);
  }
}

function addToCart(product) {
  cart.push(product);
  renderCart();
}

function renderCart() {
  cartList.innerHTML = '';

  if (cart.length === 0) {
    cartList.innerHTML = '<li class="cart-item">Your purchase slot is empty. Add an item to start shopping.</li>';
    itemCount.textContent = '0';
    totalLabel.textContent = '₱0';
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    const row = document.createElement('li');
    row.className = 'cart-item';
    row.textContent = `${item.name} — ₱${item.price}`;
    cartList.appendChild(row);
    total += item.price;
  });

  itemCount.textContent = `${cart.length}`;
  totalLabel.textContent = `₱${total}`;
}

renderProducts();
renderGallery();
renderCart();
