let userinfo=document.querySelector(".user-info")
let username=document.querySelector(".username")
let header_div=document.querySelector(".header-btn-div")

if(localStorage.getItem("fname")){
    header_div.remove()
    userinfo.style.display="flex"
    username.innerHTML=`Hello,  ${localStorage.getItem("fname")}`
}
////////////////////////////////////////////////////////////////////////

let logo=document.querySelector(".logo")
logo.addEventListener("click",function(){
    window.location="index.html"
})
// //////////////////////////////////////////////////////////////////////
let userlogout=document.querySelector(".user-btn")

userlogout.addEventListener("click",function(){
    localStorage.clear()
    setTimeout(function(){
        window.location="login.html"
    },1000)
})
// //////////////////////////////////////////////////////////////////////

let allproduct = document.querySelector(".allproduct");
let badge = document.querySelector(".badge");        
let InCart = localStorage.getItem("CartIn");
let itemincart = InCart ? JSON.parse(InCart) : [];

function draw(list){
    if(list.length === 0){
        allproduct.innerHTML = "<p>سلتك فاضية</p>";
        updateTotal();
        return;
    }

    var itemHTML = list.map(item => {
        return `
        <div class="cartin-product">
            <img src="${item.img}" alt="" class="image" width="200px">
            <div class="cartin-info">
                <p class="cartin-title">${item.name}</p>
                <p class="cartin-category">category: ${item.category}</p>
                <p class="cartin-price">price: $${item.price * item.counter}</p>
                <div class="cartin-action">
                    <div class="quantity quantityin">
                        <button class="decrease" onclick="AllCounter(this, ${item.id}, 'decrease')">-</button>
                        <span class="qty">${item.counter}</span>
                        <button class="increase" onclick="AllCounter(this, ${item.id}, 'increase')">+</button>
                    </div>
                    <button class="btn btn-danger cartin-btn" onclick="removeFromCart(${item.id}, this)">Remove From Cart</button>
                </div>
            </div>
        </div>`;
    });
    allproduct.innerHTML = itemHTML.join('')
    badge.innerHTML = itemincart.length;
    updateTotal();
}

function AllCounter(btn, id, action) {
    let product = itemincart.find(p => p.id === id);
    if(!product) return;

    let qtySpan = btn.parentElement.querySelector(".qty");
    let priceEl = btn.closest(".cartin-product").querySelector(".cartin-price");

    if(action === "increase"){
        product.counter += 1;
    } else if(action === "decrease"){
        product.counter -= 1;
        if(product.counter <= 0){
            removeFromCart(id, btn);
            return;
        }
    }

    qtySpan.innerHTML = product.counter;
    priceEl.innerHTML = `price: $${product.price * product.counter}`;

    localStorage.setItem("CartIn", JSON.stringify(itemincart));
    updateTotal();
}

function removeFromCart(id, btn){
    itemincart = itemincart.filter(p => p.id !== id);
    btn.closest(".cartin-product").remove();
    localStorage.setItem("CartIn", JSON.stringify(itemincart));
    badge.innerHTML = itemincart.length;
    updateTotal();
}

function updateTotal(){
    let total = itemincart.reduce((sum, item) => sum + item.price * item.counter, 0);
    let totalEl = document.getElementById("total-price");
    if(totalEl){
        totalEl.innerText = total;
    }
}

document.addEventListener("DOMContentLoaded", function(){
    draw(itemincart);
});



// ////////////////////////////////////////////////////////////////////////////

let fav_product=document.querySelector(".fav-product")
let FavInCArt=localStorage.getItem("FavCArt")


if(FavInCArt){
    let itemFav=JSON.parse(FavInCArt)
    drawFav(itemFav)
}

function drawFav(list){
    var item1=list.map((item)=>{
        return  `
            <div class="card CardFav" style="width:250px">
                <img class="card-img-top" src="${item.img}" alt="Card image">
                <div class="card-body">
                    <h4 class="card-title">${item.name}</h4>
                    <p class="card-text">category: ${item.category}</p>
                    <i class="fa-solid fa-heart text-danger"  onclick="removeFav(${item.id}, this)"></i>
                </div>
            </div>`
    })
    fav_product.innerHTML=item1.join('')
}

function removeFav(id, icon) {
    let FavInCArt = localStorage.getItem("FavCArt");
    if(!FavInCArt) return;

    let itemFav = JSON.parse(FavInCArt);
    itemFav = itemFav.filter(p => p.id !== id);

    localStorage.setItem("FavCArt", JSON.stringify(itemFav));

    icon.closest(".card").remove();
}


