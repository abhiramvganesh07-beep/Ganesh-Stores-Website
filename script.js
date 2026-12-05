// Ganesh Stores - script.js

// ---------- 1. Mobile menu ----------
var menuBtn = document.getElementById("menu-btn");
var menuList = document.getElementById("menu-list");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    menuList.classList.toggle("open");
    menuBtn.innerHTML = menuList.classList.contains("open") ? "&#10005;" : "&#9776;";
  });
}

// ---------- 2. Product list (no prices) ----------
// TODO: replace names, descriptions and photo file names with real ones
var products = [
  { id: 1, name: "Mysorepak", category: "sweets", desc: "Our star sweet. Made fresh from gram flour, sugar and ghee, and it melts in the mouth.", photo: "images/mysorepak.jpg" },
  { id: 2, name: "Rava Laddu", category: "sweets", desc: "Roasted rava with ghee, sugar, cardamom, cashews and raisins, rolled into soft balls.", photo: "images/rava-laddu.jpg" },
  { id: 3, name: "Wheat Halwa", category: "sweets", desc: "Traditional wheat halwa made with ghee and sugar, topped with cashews.", photo: "images/wheat-halwa.jpg" },
  { id: 4, name: "Chakli / Murukku", category: "savoury", desc: "Crispy spirals made from rice flour and urad dal, deep fried until golden.", photo: "images/murukku.jpg" },
  { id: 5, name: "Banana Chips", category: "savoury", desc: "Thin, crispy raw banana chips fried fresh.", photo: "images/banana-chips.jpg" },
  { id: 6, name: "Dehydrated Bitter Gourd", category: "savoury", desc: "Sun-dried bitter gourd slices. Fry them for a crunchy Kerala side dish or snack.", photo: "images/bitter-gourd.jpg" },
  { id: 7, name: "Kalan", category: "savoury", desc: "Thick, tangy Kerala curry of raw plantain in yogurt and coconut, a Sadhya favourite.", photo: "images/kalan.jpg" },
  { id: 8, name: "Sambar Powder", category: "spices", desc: "Freshly roasted and milled blend for sambar, kuzhambu and kootu.", photo: "images/sambar-powder.jpg" }
];

// cart is an array of objects like { name: "Ladoo", qty: 2 }
var cart = [];
var saved = localStorage.getItem("ganeshCart");
if (saved) {
  cart = JSON.parse(saved);
}

function saveCart() {
  localStorage.setItem("ganeshCart", JSON.stringify(cart));
}

// ---------- 3. Show products ----------
var productList = document.getElementById("product-list");

function showProducts(category) {
  productList.innerHTML = "";
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    if (category === "all" || p.category === category) {
      var card = document.createElement("div");
      card.className = "card";
      if (p.name === "Mysorepak") { card.className = "card star"; }
      card.innerHTML =
        (p.photo ? '<img class="pimg" src="' + p.photo + '" alt="' + p.name + '">' : '<div class="photo">Photo coming soon</div>') +
        '<h3>' + p.name + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<button class="btn" onclick="addItem(' + p.id + ')">Add to Cart</button>';
      productList.appendChild(card);
    }
  }
}

// ---------- 4. Cart functions ----------
function addItem(id) {
  var product = products.find(function (p) { return p.id === id; });
  var existing = cart.find(function (c) { return c.name === product.name; });
  if (existing) {
    existing.qty = existing.qty + 1;
  } else {
    cart.push({ name: product.name, qty: 1 });
  }
  saveCart();
  showCart();
}

function changeQty(index, amount) {
  cart[index].qty = cart[index].qty + amount;
  if (cart[index].qty <= 0) { cart.splice(index, 1); }
  saveCart();
  showCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  showCart();
}

function showCart() {
  var box = document.getElementById("cart-items");
  var count = document.getElementById("cart-count");
  if (!box) { return; }
  box.innerHTML = "";
  var total = 0;
  if (cart.length === 0) {
    box.innerHTML = "<p>Your list is empty. Add some items above.</p>";
  }
  for (var i = 0; i < cart.length; i++) {
    total = total + cart[i].qty;
    box.innerHTML +=
      '<div class="cart-row"><span>' + cart[i].name + '</span><span>' +
      '<button onclick="changeQty(' + i + ', -1)">-</button> ' + cart[i].qty +
      ' <button onclick="changeQty(' + i + ', 1)">+</button> ' +
      '<button class="remove" onclick="removeItem(' + i + ')">Remove</button></span></div>';
  }
  if (count) { count.textContent = total; }
}

// ---------- 5. Filter buttons ----------
var filterBtns = document.querySelectorAll(".filters button");
for (var j = 0; j < filterBtns.length; j++) {
  filterBtns[j].addEventListener("click", function () {
    for (var k = 0; k < filterBtns.length; k++) { filterBtns[k].classList.remove("on"); }
    this.classList.add("on");
    showProducts(this.getAttribute("data-cat"));
  });
}

if (productList) { showProducts("all"); }
showCart();

// ---------- 6. Contact / order form ----------
var form = document.getElementById("order-form");
if (form) {
  // show the cart items inside the form
  var orderText = "";
  for (var n = 0; n < cart.length; n++) {
    orderText = orderText + cart[n].name + " x " + cart[n].qty + "\n";
  }
  document.getElementById("items").value = orderText;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var place = document.getElementById("place").value;
    var items = document.getElementById("items").value.trim();
    var msg = document.getElementById("msg");

    if (name === "" || phone === "" || items === "") {
      msg.textContent = "Please fill in your name, phone number and the items you want.";
      msg.className = "error";
      return;
    }
    var text = "Hello Ganesh Stores, I would like to order.\nName: " + name +
      "\nPhone: " + phone + "\nDeliver to: " + place + "\nItems:\n" + items;
    // WhatsApp number of Ganesh Stores (country code, no + sign)
    var link = "https://wa.me/919847175717?text=" + encodeURIComponent(text);
    msg.className = "";
    msg.textContent = "Thank you, " + name + "! Opening WhatsApp so you can send your request.";
    window.open(link, "_blank");
  });
}
