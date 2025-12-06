
let cartCount=document.getElementById("cart-count")
let cart= document.querySelector(".cart")
let popup = document.getElementById("popup");
let popupTitle = document.getElementById("popup-title");
let submitBtn = document.getElementById("submit-btn");

let authArea = document.getElementById("auth-area");

//product array
const products = [
  {
    id: "1",
    category: "Wearables",
    name: "Smart Watch",
    description: "Feature-packed smartwatch with health tracking, heart rate monitor, and AMOLED display.",
    currentPrice: "₹2499",
    oldPrice: "₹4999",
    stock: 30,
    image: "https://img4.dhresource.com/webp/m/0x0/f3/albu/jc/m/12/b6614cb3-4c3f-4fe9-932e-e10ecf017dd8.jpg",
    rating: 4
  },
  {
    id: "2",
    category: "Computers",
    name: "Laptop",
    description: "Powerful laptop with a quad-core i5 processor, 8GB RAM, 256GB SSD, and a 14-inch FHD display.",
    currentPrice: "₹39999",
    oldPrice: "₹59999",
    stock: 50,
    image: "https://tse4.mm.bing.net/th/id/OIP.v3JT9hyiy_hphz0rQGYPIwHaFs?rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: 5
  },
  {
    id: "3",
    category: "Mobiles",
    name: "Smartphone",
    description: "Sleek smartphone with 120Hz AMOLED display, 5000mAh battery, and 108MP triple camera setup.",
    currentPrice: "₹17999",
    oldPrice: "₹21999",
    stock: 100,
    image: "https://neckermanndirect.eu/504781-large_default/2022-global-version-i14-pro-max-5g-smartphone-16g1tb-73-inch-cellular-8000mah-phone-5g-network-50mp-unlocked-dual-sim-phone.jpg",
    rating: 5
  },
  {
    id: "4",
    category: "Accessories",
    name: "Wireless Earbuds",
    description: "Noise-cancelling Bluetooth earbuds with 24-hour battery life and deep bass sound.",
    currentPrice: "₹1499",
    oldPrice: "₹2999",
    stock: 80,
    image: "https://tse2.mm.bing.net/th/id/OIP.y2vsMyZPmPuvYmSHAzyuRwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: 4
  },
  {
    id: "5",
    category: "Gaming",
    name: "Gaming Mouse",
    description: "Ergonomic RGB gaming mouse with 16000 DPI sensor and 6 programmable buttons.",
    currentPrice: "₹999",
    oldPrice: "₹1999",
    stock: 70,
    image: "https://www.kindpng.com/picc/m/493-4931367_mouse-hd-png-download.png",
    rating: 4
  },
  {
    id: "6",
    category: "Home Appliances",
    name: "Bluetooth Speaker",
    description: "Portable Bluetooth speaker with powerful sound, deep bass, and waterproof design.",
    currentPrice: "₹1199",
    oldPrice: "₹2499",
    stock: 40,
    image: "https://tse2.mm.bing.net/th/id/OIP.v-RA9p3PcbIr-ME2KnH42QAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: 5
  },
  {
    id: "7",
    category: "Cameras",
    name: "DSLR Camera",
    description: "Professional DSLR with 24MP lens, 4K video recording, and Wi-Fi connectivity.",
    currentPrice: "₹44999",
    oldPrice: "₹59999",
    stock: 25,
    image: "https://tse3.mm.bing.net/th/id/OIP.LWtMnUYv7wO9FD3NqpDRGQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: 5
  },
  {
    id: "8",
    category: "Computers",
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with blue switches and durable aluminium frame.",
    currentPrice: "₹2499",
    oldPrice: "₹4999",
    stock: 60,
    image: "https://cdn.shopify.com/s/files/1/0059/0630/1017/t/5/assets/keychronv3custommechanicalkeyboardwithqmkviafrostedblackversion-1665384038355.jpg?v=1665384040",
    rating: 4
  }
];

//dynamic card array
function showCards(products) {

  const container = document.querySelector(".products-container");
  products.forEach((product) => {




    // Create main card container
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("data-id", product.id);

    // Category
    const cardP = document.createElement("p");
    cardP.classList.add("card-p");
    cardP.textContent = product.category;
    card.appendChild(cardP);

    // Product image
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.classList.add("card-img");
    card.appendChild(img);

    // Product name
    const productName = document.createElement("h3");
    productName.classList.add("product-name");
    productName.textContent = product.name;
    card.appendChild(productName);

    // Rating section
    const ratingDiv = document.createElement("div");
    ratingDiv.classList.add("product-rating");

    for (let i = 0; i < product.rating; i++) {
      const star = document.createElement("i");
      star.classList.add("fa-solid", "fa-star");
      ratingDiv.appendChild(star);
    }
    card.appendChild(ratingDiv);

    // Description
    const desc = document.createElement("p");
    desc.classList.add("product-description");
    desc.textContent = product.description;
    card.appendChild(desc);

    // Price section
    const priceDiv = document.createElement("div");
    priceDiv.classList.add("product-price");

    const currentPrice = document.createElement("p");
    currentPrice.classList.add("current-price");
    currentPrice.textContent = product.currentPrice;

    const oldPrice = document.createElement("p");
    oldPrice.classList.add("old-price");
    oldPrice.textContent = product.oldPrice;

    priceDiv.appendChild(currentPrice);
    priceDiv.appendChild(oldPrice);
    card.appendChild(priceDiv);

    // Stock info
    const stock = document.createElement("p");
    stock.classList.add("stock");
    stock.innerHTML = `Total Stocks Available: <span>${product.stock}</span>`;
    card.appendChild(stock);

    // Quantity section
    const quantityContainer = document.createElement("div");
    quantityContainer.classList.add("quantity-container");

    const label = document.createElement("label");
    label.textContent = "Quantity (Pieces):";
    quantityContainer.appendChild(label);

    const quantityControls = document.createElement("div");
    quantityControls.classList.add("quantity-controls");

    const decreaseBtn = document.createElement("button");
    decreaseBtn.classList.add("decrease");
    decreaseBtn.textContent = "-";

    const quantityText = document.createElement("p");
    quantityText.classList.add("quantity");
    const quantity = localStorage.getItem(`card_${product.id}_quantity`);
    quantityText.textContent = quantity ? quantity : "1"

    const increaseBtn = document.createElement("button");
    increaseBtn.classList.add("increase");
    increaseBtn.textContent = "+";

    quantityControls.appendChild(decreaseBtn);
    quantityControls.appendChild(quantityText);
    quantityControls.appendChild(increaseBtn);

    quantityContainer.appendChild(quantityControls);
    card.appendChild(quantityContainer);

    // Add to cart button
    const addCartBtn = document.createElement("button");
    addCartBtn.classList.add("add-cart");
    addCartBtn.innerHTML = "🛒 Add To Cart";
    card.appendChild(addCartBtn);

    // Finally, add the card to the page








    container.appendChild(card);

  });


};
showCards(products);


//increament and decreament function
document.querySelector(".products-container").addEventListener("click", (e) => {





  if (e.target.classList.contains("increase")) {
    const card = e.target.closest(".card");
    const quantityText = card.querySelector(".quantity");
    const productId = card.getAttribute("data-id");
    let value = parseInt(quantityText.textContent);
    let stock = parseInt(card.querySelector(".stock span").textContent)
    if (value < stock) {
      value++;
      quantityText.textContent = value;

      localStorage.setItem(`card_${productId}_quantity`, value)

    }
  }

  if (e.target.classList.contains("decrease")) {
    
    let card=e.target.closest(".card")
    const quantityText = card.querySelector(".quantity");
    const productId = card.getAttribute("data-id");
    let value = parseInt(quantityText.textContent);
    if (value >1) {
      value--;
      quantityText.textContent = value;
      
      
      
      localStorage.setItem(`card_${productId}_quantity`, value);
    }
  }
});

// add to cart function
document.querySelector(".products-container").addEventListener("click", (e) => {

  if (e.target.classList.contains("add-cart")) {
    const card = e.target.closest(".card")
    const addCartBtn = card.querySelector(".add-cart")
    const productId = card.getAttribute("data-id");
    const name = card.querySelector(".product-name").textContent;
    const priceText = card.querySelector(".current-price").textContent.trim();
    const price = parseFloat(priceText.replace(/[^\d.]/g, ""));
     const oldPriceText = card.querySelector(".old-price").textContent.trim();
    const oldPrice = parseFloat(oldPriceText.replace(/[^\d.]/g, ""));
    const image = card.querySelector("img").src;
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    const stock=card.querySelector(".stock")
    let stockValue = parseInt(stock.textContent.replace(/[^0-9]/g,""));
    
    
    
    
    
    const product=
  {
  id: productId,       
  name: name,          
  price: price,
  oldPrice: oldPrice,
  image: image,
  quantity: quantity,
  stock:stockValue,
}

 let cart= localStorage.getItem("cart");
 cart=cart?JSON.parse(cart):[];
const existingProduct= cart.find((item)=>{

  return item.id==productId;
})
if(existingProduct){
  existingProduct.quantity+=quantity;
}
else{
  cart.push(product)
}

localStorage.setItem("cart",JSON.stringify(cart))
updateCartCount();
alert(`cart${productId}_added`)

}});


function updateCartCount(){
let cart=localStorage.getItem("cart")
let cartArray= cart?JSON.parse(cart):[]
let totalCount=cartArray.length;
cartCount.textContent=totalCount
}
updateCartCount();




/// this code is for click on cart section...
cart.addEventListener("click",()=>{
  window.location.href="cartpage.html"
})


// ----------------------------------------
// SELECTORS
// ----------------------------------------


const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passInput = document.getElementById("passInput");

const closeBtn = document.getElementById("close-btn");

// Buttons on header
const signInBtn = document.querySelector(".sign-in");
const signUpBtn = document.querySelector(".sign-up");

let mode = "signup"; // signup OR signin

// ----------------------------------------
// OPEN POPUP
// ----------------------------------------
signUpBtn.addEventListener("click", () => {
  mode = "signup";
  popupTitle.textContent = "Sign Up";
  nameInput.style.display = "block";
  popup.style.display = "flex";
});

signInBtn.addEventListener("click", () => {
  mode = "signin";
  popupTitle.textContent = "Sign In";
  nameInput.style.display = "none";
  popup.style.display = "flex";
});

// ----------------------------------------
// CLOSE POPUP
// ----------------------------------------
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// ----------------------------------------
// SUBMIT (SIGN UP / SIGN IN)
// ----------------------------------------
submitBtn.addEventListener("click", () => {
  const name = nameInput.value;
  const email = emailInput.value;
  const pass = passInput.value;

  if (mode === "signup") {
    if (!name || !email || !pass) {
      alert("Please fill all details");
      return;
    }

    // Save data in localStorage
    localStorage.setItem("user", JSON.stringify({ name, email, pass }));
    alert("Account created successfully!");
    popup.style.display = "none";

  } else {
    // SIGN IN MODE
    let userData = JSON.parse(localStorage.getItem("user"));

    if (!userData) {
      alert("No account found! Please Sign Up first.");
      return;
    }

    if (email === userData.email && pass === userData.pass) {
      alert("Login Successful!");
      localStorage.setItem("loggedIn", "true");
      popup.style.display = "none";
      showUser();  // update UI
    } else {
      alert("Incorrect Email or Password");
    }
  }
});

// ----------------------------------------
// SHOW USER NAME AFTER LOGIN
// ----------------------------------------
function showUser() {
  let user = JSON.parse(localStorage.getItem("user"));
  let loggedIn = localStorage.getItem("loggedIn");

  if (loggedIn === "true") {
    document.querySelector(".sign-buttons").innerHTML = `
      <p>Welcome, <b>${user.name}</b></p>
      <button id="logout-btn" style="background:red; color:white;">Logout</button>
    `;

    document.getElementById("logout-btn").addEventListener("click", logout);
  }
}

// ----------------------------------------
// LOGOUT
// ----------------------------------------
function logout() {
  localStorage.removeItem("loggedIn");
  location.reload(); // simply refresh page
}

// ----------------------------------------
// RUN ON PAGE LOAD
// ----------------------------------------
showUser();


