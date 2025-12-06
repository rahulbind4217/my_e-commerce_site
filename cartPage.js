let home=document.querySelector(".home")
let cardsContainer=document.querySelector(".cards-container")
let checkoutBtn=document.querySelector(".checkout-btn")
let cart= localStorage.getItem("cart");
let subTotal=document.querySelector("#subtotal-amount")
let shipping=document.querySelector("#shipping-amount")
let total=document.querySelector("#total-amount")
cart=JSON.parse(cart)||[];


function showCartItems(cart){

	cart.forEach((item)=>{
		// Card wrapper



const card = document.createElement("div");
card.className = "product-card";
card.dataset.price = item.price; 
card.dataset.id = item.id;
card.dataset.stock=item.stock;









// Product image
const img = document.createElement("img");
img.src = item.image; // replace with actual image
img.alt = "Product Image";
img.className = "product-image";

// Product info
const info = document.createElement("div");
info.className = "product-info";

const name = document.createElement("h3");
name.className = "product-name";
name.textContent = item.name;

const price = document.createElement("p");
price.className = "product-price";
price.textContent = `₹${item.price*item.quantity}`;

// Quantity controls
const quantityControls = document.createElement("div");
quantityControls.className = "quantity-controls";

const decrementBtn = document.createElement("button");
decrementBtn.className = "decrement";
decrementBtn.textContent = "-";

const quantitySpan = document.createElement("span");
quantitySpan.className = "quantity";
quantitySpan.textContent = item.quantity;

const incrementBtn = document.createElement("button");
incrementBtn.className = "increment";
incrementBtn.textContent = "+";

quantityControls.append(decrementBtn, quantitySpan, incrementBtn);

// Append name, price, quantity to info
info.append(name, price, quantityControls);

// Remove button
const removeBtn = document.createElement("button");
removeBtn.className = "remove-btn";
removeBtn.textContent = "Remove";

// Append all to card
card.append(img, info, removeBtn);

cardsContainer.append(card)

	
		
	})
}


showCartItems(cart);

cardsContainer.addEventListener("click",(e)=>{

	if(e.target.className.includes("decrement")){
		const card =e.target.closest(".product-card")
		const quantity= card.querySelector(".quantity")
		let value=parseInt(quantity.textContent)
		let priceText=card.querySelector(".product-price")
		let price= parseInt(priceText.textContent.replace(/[^0-9]/g, ""))
		let basePrice=card.dataset.price;
		let productId =parseInt(card.dataset.id);
		let foundProduct=cart.find((product)=>{
			return product.id==productId
		})
		

		if(foundProduct){
			if(value>1){
			value--;
			quantity.textContent=value;
			price=basePrice*value
			priceText.textContent=`₹${price}`


			foundProduct.quantity=value;
			localStorage.setItem("cart",JSON.stringify(cart))

		}
		}
		updateTotalPrice()
		shippingCharges()
	}

	if(e.target.className.includes("increment")){
		const card=e.target.closest(".product-card")
		const quantity= card.querySelector(".quantity")
		let value=parseInt(quantity.textContent)
		let priceText=card.querySelector(".product-price")
		let price= parseInt(priceText.textContent.replace(/[^0-9]/g, ""))
		let basePrice=parseInt(card.dataset.price);
		let stock =parseInt(card.dataset.stock);
		let productId =parseInt(card.dataset.id);

		let foundProduct= cart.find((product)=>{
			return product.id==productId
		})
		
		if(foundProduct){
			if(stock>value){
			value++
			quantity.textContent=value;
			priceText.textContent=`₹${basePrice*value}`

			foundProduct.quantity=value;
			localStorage.setItem("cart",JSON.stringify(cart))
			
		}
		}
		updateTotalPrice()
		shippingCharges()
	}

	if(e.target.className.includes("remove-btn")){
		let card= e.target.closest(".product-card")
		let removeBtn=card.querySelector(".remove-btn")
		let productId=parseInt(card.dataset.id)
		
		
		let updatedCart= cart.filter((product)=>{

			return parseInt(product.id) !== parseInt(productId);
			
		})
		localStorage.setItem("cart",JSON.stringify(updatedCart))
		card.remove();
		console.log(cart);
		
		
	}


})

function updateTotalPrice(){
	let totalPrice = cart.reduce((acc, product) => {
		return acc + (parseInt(product.price) * parseInt(product.quantity));
	}, 0);

	subTotal.textContent = `₹${totalPrice}`;
}

updateTotalPrice()
function shippingCharges() {

    let totalPrice = cart.reduce((acc, product) => {
        let cleanPrice = parseInt(product.price.toString().replace(/[^0-9]/g, ''));
        let qty = parseInt(product.quantity);

        return acc + (cleanPrice * qty);
    }, 0);

    

    if (totalPrice < 5000) {
        shipping.textContent = `₹79`;
    } 
    else if (totalPrice < 10000) {
        shipping.textContent = `₹49`;
    } 
    else {
        shipping.textContent = `₹0`;
    }
}

function updateSubTotal() {
    let subTotalPrice = cart.reduce((acc, p) => {
        return acc + (parseInt(p.price) * parseInt(p.quantity));
    }, 0);

    subTotal.textContent = `₹${subTotalPrice}`;
    return subTotalPrice;
}


function calculateShipping(subTotalPrice) {
    let ship = 0;

    if (subTotalPrice < 5000) ship = 79;
    else if (subTotalPrice < 10000) ship = 49;
    else ship = 0;

    shipping.textContent = `₹${ship}`;
    return ship;
}


function updateGrandTotal() {
    const sub = updateSubTotal();
    const ship = calculateShipping(sub);

    const grand = sub + ship;
    total.textContent = `₹${grand}`;
}

if (e.target.className.includes("remove-btn")) {
    let card = e.target.closest(".product-card");
    let productId = parseInt(card.dataset.id);

    cart = cart.filter(product => product.id !== productId);

    localStorage.setItem("cart", JSON.stringify(cart));

    card.remove();

    updateGrandTotal();
}


updateTotalPrice();
shippingCharges();
updateGrandTotal();







// checkoutBtn.addEventListener("click",(e)=>{
// 	console.log("clicked tn");
	
// })