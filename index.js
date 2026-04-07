// The quantity controls
const minusBtn = document.querySelector('.minus'); 
const plusBtn = document.querySelector('.plus');   
const qtyDisplay = document.querySelector('.quantity');  
 
const addToCartBtn = document.querySelector('.add-to-cart-btn');

const cartModal = document.getElementById('cart-modal');
const cartIcon = document.querySelector('.cart-icon');
const cartCount = document.querySelector('.cart-count');

const mainProductImage = document.querySelector(".product-image");
const thumbnails = document.querySelectorAll(".thumbnail");
 

let currentQty = 0; 
 
plusBtn.onclick = function() {
    currentQty++; // Add 1
    qtyDisplay.innerText = currentQty;
};

minusBtn.onclick = function() { 
    if (currentQty > 0) {
        currentQty--;
        qtyDisplay.innerText = currentQty;
    }
};

addToCartBtn.onclick = function() {
    if (currentQty === 0) {
        alert("Please add at least one item!");
        return;
    } 
    cartCount.innerText = currentQty; 
    cartCount.style.display = "block"; 
};

cartIcon.onclick = function() { 
    if (cartCount.innerText === "0") {  
    cartModal.classList.toggle('active');
    }else {  
        cartModal.innerHTML = `
            <h3>Cart</h3>
            <p>You have ${currentQty} items in your cart.</p>
            <p>125 x ${currentQty} = $${125 * currentQty}.00</p>
        `;
        cartModal.classList.toggle('active');
    }
};

thumbnails.forEach((thumb) => {
  thumb.onclick = function () {
    document.querySelector(".thumbnail.active").classList.remove("active");
    this.classList.add("active"); 
    const newSrc = this.src.replace("-thumbnail", "");
    mainProductImage.src = newSrc;
    console.log("Main image changed to:", newSrc);
  };
});