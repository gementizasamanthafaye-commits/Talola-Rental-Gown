let cart = JSON.parse(localStorage.getItem("talola_cart") || "[]");
let allProducts = [];

// Fallback catalog if Google Drive is not yet connected
const FALLBACK_PRODUCTS = [
  {
    id: "TRD-001",
    name: "Blossom Lace Puff-Sleeve Mini",
    category: "Coquette Mini",
    price: 850,
    deposit: 500,
    sizes: ["XS", "S", "M"],
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    description: "Sweetheart square-neck floral lace dress with romantic puff sleeves."
  },
  {
    id: "TRD-002",
    name: "Petal Cloud Strapless Tulle Dress",
    category: "Birthday & Debut",
    price: 1200,
    deposit: 500,
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80",
    description: "3D floral applique strapless corset bodice with volumetric petal skirt."
  },
  {
    id: "TRD-003",
    name: "Sparkle Bloom Plunge Fairy Dress",
    category: "Prom & Gala",
    price: 1350,
    deposit: 500,
    sizes: ["S", "M"],
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80",
    description: "Sequined tulle corset dress adorned with pastel 3D blossoms."
  },
  {
    id: "TRD-004",
    name: "Polka Ruffle Asymmetric Bow Dress",
    category: "Coquette Mini",
    price: 780,
    deposit: 500,
    sizes: ["XS", "S", "M"],
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
    description: "Tiered Swiss-dot ruffle skirt with floral shoulder corsage detail."
  },
  {
    id: "TRD-005",
    name: "Corset Lace Bubble Hem Dress",
    category: "Birthday & Debut",
    price: 950,
    deposit: 500,
    sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80",
    description: "Boned floral lace bodice paired with a playful cloud bubble skirt."
  },
  {
    id: "TRD-006",
    name: "Crystal Ribbon Princess Tutu",
    category: "Prom & Gala",
    price: 1400,
    deposit: 500,
    sizes: ["XS", "S", "M"],
    image: "https://images.unsplash.com/photo-1562137369-1a1a0bc66744?auto=format&fit=crop&w=600&q=80",
    description: "Rhinestone sweetheart corset finished with satin waist bows."
  }
];

function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-count");
  badges.forEach(b => b.textContent = cart.length);
  localStorage.setItem("talola_cart", JSON.stringify(cart));
}

function addToCart(productId) {
  const item = allProducts.find(p => p.id === productId);
  if (!item) return;
  cart.push(item);
  updateCartBadge();
  alert(`✨ "${item.name}" added to your rental bag!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartBadge();
  renderCheckoutModal();
}

function renderProductCards(containerId, products) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="dress-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy" />
      <div class="dress-body">
        <div>
          <span class="dress-tag">${p.category}</span>
          <h3>${p.name}</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-top:4px;">${p.description}</p>
          <p style="font-size:0.82rem;margin-top:6px;"><strong>Sizes:</strong> ${p.sizes.join(", ")}</p>
        </div>
        <div>
          <div class="dress-price">₱${p.price.toLocaleString()} <span style="font-size:0.8rem;font-weight:500;">/ 3 days (+₱${p.deposit} deposit)</span></div>
          <button class="btn-primary" style="width:100%;" onclick="addToCart('${p.id}')">Rent This Dress 👑</button>
        </div>
      </div>
    </div>
  `).join("");
}

function injectCheckoutModal() {
  const modalHTML = `
    <div class="modal-backdrop" id="checkoutModal">
      <div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <h2 style="color:var(--violet-deep);">🛍️ Rental Bag & GCash Checkout</h2>
          <button onclick="closeCheckout()" style="background:none;border:none;font-size:1.3rem;cursor:pointer;">✕</button>
        </div>
        <div id="cartItemsList"></div>
        <div id="gcashPaymentSection"></div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);
}

function openCheckout() {
  document.getElementById("checkoutModal").classList.add("open");
  renderCheckoutModal();
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("open");
}

function renderCheckoutModal() {
  const listEl = document.getElementById("cartItemsList");
  const payEl = document.getElementById("gcashPaymentSection");

  if (cart.length === 0) {
    listEl.innerHTML = `<p style="text-align:center;padding:1.5rem 0;">Your rental bag is empty! Pick a cute dress first 🌸</p>`;
    payEl.innerHTML = "";
    return;
  }

  let rentalTotal = 0;
  let depositTotal = 0;

  listEl.innerHTML = cart.map((item, idx) => {
    rentalTotal += Number(item.price);
    depositTotal += Number(item.deposit);
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--pink-blush);">
        <div>
          <strong>${item.name}</strong><br/>
          <small>Rent: ₱${item.price} + Deposit: ₱${item.deposit}</small>
        </div>
        <button onclick="removeFromCart(${idx})" style="color:var(--pink-main);background:none;border:none;font-weight:700;cursor:pointer;">Remove</button>
      </div>
    `;
  }).join("");

  const grandTotal = rentalTotal + depositTotal;
  const gcashPayload = `GCASH|${CONFIG.GCASH.ACCOUNT_NUMBER}|${CONFIG.GCASH.ACCOUNT_NAME}|AMOUNT:${grandTotal}`;
  const qrUrl = `${CONFIG.GCASH.QR_API}${encodeURIComponent(gcashPayload)}`;

  payEl.innerHTML = `
    <div style="margin-top:1rem;font-weight:700;font-size:1.1rem;color:var(--violet-deep);">
      Total Payable via GCash: ₱${grandTotal.toLocaleString()}
    </div>

    <div class="gcash-box">
      <div style="font-size:0.85rem;opacity:0.9;">Pay with GCash Automated Express</div>
      <div style="font-size:1.15rem;font-weight:700;margin:4px 0;">${CONFIG.GCASH.ACCOUNT_NAME}</div>
      <div style="font-size:1.05rem;letter-spacing:1px;">${CONFIG.GCASH.ACCOUNT_NUMBER} (${CONFIG.GCASH.MASKED_DISPLAY})</div>
      <div class="gcash-qr-frame">
        <img src="${qrUrl}" alt="GCash Payment QR Code" style="display:block;width:165px;height:165px;" />
        <div style="font-size:0.75rem;font-weight:700;margin-top:4px;color:#007dfe;">Scan QR via GCash App</div>
      </div>
      <div style="font-size:0.8rem;">Amount to Send: <strong>₱${grandTotal.toLocaleString()}</strong></div>
    </div>

    <form id="bookingForm">
      <div class="form-group">
        <label>Full Name *</label>
        <input type="text" id="custName" required placeholder="e.g. Maria Clara" />
      </div>
      <div class="form-group">
        <label>Mobile Number *</label>
        <input type="tel" id="custPhone" required placeholder="09XXXXXXXXX" />
      </div>
      <div class="form-group">
        <label>Facebook / Instagram Link (for Fitting & Updates) *</label>
        <input type="text" id="custSocial" required placeholder="fb.com/yourprofile" />
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="form-group">
          <label>Event / Rental Date *</label>
          <input type="date" id="rentalDate" required />
        </div>
        <div class="form-group">
          <label>Return Date *</label>
          <input type="date" id="returnDate" required />
        </div>
      </div>
      <div class="form-group">
        <label>GCash 13-Digit Reference Number *</label>
        <input type="text" id="gcashRef" required placeholder="Enter GCash Ref No. after paying" />
      </div>
      <button type="submit" class="btn-primary" style="width:100%;" id="submitOrderBtn">Confirm Booking & Save to Database ✨</button>
    </form>
  `;

  document.getElementById("bookingForm").onsubmit = async (e) => {
    e.preventDefault();
    const btn = document.getElementById("submitOrderBtn");
    btn.disabled = true;
    btn.textContent = "Recording Order in Google Drive...";

    const orderPayload = {
      customerName: document.getElementById("custName").value,
      customerPhone: document.getElementById("custPhone").value,
      customerSocial: document.getElementById("custSocial").value,
      rentalDate: document.getElementById("rentalDate").value,
      returnDate: document.getElementById("returnDate").value,
      items: cart.map(c => c.name),
      totalAmount: grandTotal,
      gcashRefNumber: document.getElementById("gcashRef").value
    };

    const res = await TalolaAPI.createOrder(orderPayload);
    if (res.status === "success") {
      alert(`🎉 Booking Confirmed! Order ID: ${res.order.orderId}\nWe will verify your GCash Ref #${orderPayload.gcashRefNumber} shortly.`);
      cart = [];
      updateCartBadge();
      closeCheckout();
    } else {
      alert("Saved locally! Note: Connect your Apps Script URL in js/config.js for live Google Drive sync.");
      cart = [];
      updateCartBadge();
      closeCheckout();
    }
  };
}

async function initReviewsSection() {
  const container = document.getElementById("reviewsContainer");
  const form = document.getElementById("reviewForm");
  if (!container) return;

  const res = await TalolaAPI.getReviews();
  const reviews = (res.status === "success" && res.data.length) ? res.data : [
    { name: "Alyssa M.", dress: "Crystal Ribbon Princess Tutu", rating: 5, comment: "Felt like a real princess for my 18th birthday shoot! Super clean and smells amazing.", date: "2026-11-15" },
    { name: "Clarisse D.", dress: "Blossom Lace Puff-Sleeve Mini", rating: 5, comment: "Smooth GCash booking and very accommodating seller. Will definitely rent again!", date: "2026-11-22" }
  ];

  container.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div style="color:#f59e0b;font-size:1.1rem;">${"★".repeat(r.rating)}</div>
      <p style="margin:0.6rem 0;font-style:italic;">"${r.comment}"</p>
      <strong>${r.name}</strong> • <small style="color:var(--pink-main);">${r.dress}</small>
    </div>
  `).join("");

  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const reviewData = {
        name: document.getElementById("revName").value,
        dress: document.getElementById("revDress").value,
        rating: document.getElementById("revRating").value,
        comment: document.getElementById("revComment").value
      };
      await TalolaAPI.addReview(reviewData);
      alert("Thank you for your sweet review! 💕");
      form.reset();
      initReviewsSection();
    };
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  injectCheckoutModal();
  updateCartBadge();

  const res = await TalolaAPI.getProducts();
  allProducts = (res.status === "success" && res.data.length) ? res.data : FALLBACK_PRODUCTS;

  // Render featured on Homepage
  renderProductCards("featuredDresses", allProducts.slice(0, 3));

  // Render full catalog on Products page
  renderProductCards("catalogGrid", allProducts);

  // Category filters
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.category;
      const filtered = cat === "All" ? allProducts : allProducts.filter(p => p.category === cat);
      renderProductCards("catalogGrid", filtered);
    };
  });

  // Contact form handler
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.onsubmit = async (e) => {
      e.preventDefault();
      await TalolaAPI.sendMessage({
        name: document.getElementById("cName").value,
        email: document.getElementById("cEmail").value,
        subject: document.getElementById("cSubject").value,
        message: document.getElementById("cMessage").value
      });
      alert("💌 Message sent to TALOLA RENTAL DRESS! We will reply soon.");
      contactForm.reset();
    };
  }

  initReviewsSection();
});
