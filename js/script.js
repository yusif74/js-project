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

///////////////////////////////////////////////////////////////////////   product draw

let products=[
    {
        id: 1,
        name: "Silver Watch",
        price: 350,
        category: "Watches",
        img: "images/photo-1636639818651-d97365346a5c.avif",
        counter:1
    },
    {
        id: 2,
        name: "Diamond Ring",
        price: 580,
        category: "Rings",
        img: "images/OIP.webp",
        counter:1

    },
    {
        id: 3,
        name: "Gold Necklace",
        price: 150,
        category: "Necklace",
        img: "images/photo-1722410180687-b05b50922362.avif",
        counter:1
    },
    {
        id: 4,
        name: "Black Bracelet",
        price: 100,
        category: "Bracelet",
        img: "images/bracelets2.webp",
        counter:1
    
    },
    {
        id: 5,
        name: "Set Necklace",
        price: 500,
        category: "Necklace",
        img: "images/photo-1731406322316-e4aadc43a734.avif",
        counter:1
    },
    {
        id: 6,
        name: "Golden Set Bracelet",
        price: 300,
        category: "Bracelet",
        img: "images/photo-1597006354775-2955b15ec026.avif",
        counter:1
    },
    {
        id: 7,
        name: "Classic Leather Watch",
        price: 420,
        category: "Watches",
        img: "images/photo-1612817159623-0399784fd0ce.avif",
        counter:1
    },
    {
        id:8,
        name: "Mens Perfume",
        price: 180,
        category: "Perfume",
        img: "images/photo-1708979165880-dd0ff61fa748.avif",
        counter:1
    },
    {
        id:9,
        name: "Sport Sneakers",
        price: 220,
        category: "Shoes",
        img: "images/photo-1709258228137-19a8c193be39.avif",
        counter:1
    }
]
let product=document.querySelector(".product")
function draw(list){
    var item1=list.map((item)=>{
        return `<div class="card card-product">
                <img class="card-img-top" src=${item.img} alt="Card image">
                <div class="card-body">
                    <h4 class="card-title">${item.name}</h4>
                    <p class="card-text">price: $${item.price}</p>
                    <p class="card-text">category: ${item.category}</p>
                    <div class="action-product">
                        <i   onclick="AddToFav(${item.id},this)"  class="fa-solid fa-heart"></i>
                        <button class="btn btn-primary  btn-addacrt" onclick="addtocart(${item.id},this)" > add to cart</button>
                    </div><!-- action-product -->
                </div><!-- card-body -->
                </div><!-- card -->`
    })
    product.innerHTML=item1.join('')
}
draw(products)
////////////////////////////////////////////////////////////////////////////////

let cartuser = document.querySelector(".cart-user");
let badge = document.querySelector(".badge");
let itemincart=localStorage.getItem("CartIn")? JSON.parse(localStorage.getItem("CartIn")):[];



function addtocart(id,btn){
    let chose=products.find((item)=> id === item.id)

    if(localStorage.getItem("fname")){
        if(btn.innerHTML.trim().toLowerCase()==="add to cart"){
            cartuser.innerHTML+=`
                <div class="divcart">
                    <p class="name-chose">${chose.name}</p>
                    <p class="price-chose">price: $${chose.price*chose.counter}</p>
                    <div class="quantity">
                    <button class="decrease"  onclick="AllCounter(this, ${chose.id}, 'decrease')">-</button>
                    <span class="qty">${chose.counter}</span>
                    <button class="increase" onclick="AllCounter(this, ${chose.id}, 'increase')">+</button>
                    </div>     
                </div>`
            btn.innerHTML="Remove from Cart"
            btn.style.backgroundColor=' rgba(236, 64, 64, 1)'
            btn.style.border='none'
                    
            itemincart=[...itemincart,chose]
            localStorage.setItem("CartIn",JSON.stringify(itemincart));

        }
        else if(btn.innerHTML.trim().toLowerCase()==="remove from cart"){
            let all_divcart=document.querySelectorAll(".divcart")
            all_divcart.forEach(div=>{
                let name=div.querySelector(".name-chose").innerHTML;
                if(name===chose.name){
                    div.remove()
                }
                itemincart=itemincart.filter((x)=>x.id !==id)
                localStorage.setItem("CartIn",JSON.stringify(itemincart));
            })        
            btn.innerHTML="add to cart"
            btn.style.backgroundColor=' #0d6efd'
        }
        let count=cartuser.querySelectorAll(".divcart").length
        badge.innerHTML=count
    }
    else{
        window.location="login.html"
    }
}

///////////////////////////////////////////////////////////////////////

let cart = JSON.parse(localStorage.getItem("CartIn")) || [];

products.forEach(product => {

    let exist = cart.some(item => item.id === product.id);

    if (!exist) {
        // اعرض المنتج
    }

});


///////////////////////////////////////////////////////////////////////
window.onload = function() {

    let savedCart = JSON.parse(localStorage.getItem("CartIn")) || [];

    itemincart = savedCart; 

    savedCart.forEach(item => {
        cartuser.innerHTML += `
            <div class="divcart">
                <p class="name-chose">${item.name}</p>
                <p class="price-chose">price: $${item.price * item.counter}</p>
                <div class="quantity">
                    <button class="decrease" onclick="AllCounter(this, ${item.id}, 'decrease')">-</button>
                    <span class="qty">${item.counter}</span>
                    <button class="increase" onclick="AllCounter(this, ${item.id}, 'increase')">+</button>
                </div>
            </div>
        `;
    });

    badge.innerHTML = savedCart.length;
}


///////////////////////////////////////////////////////////////////////
function AllCounter(btn, id, action) {
    let product = itemincart.find(p => p.id === id);
    if (!product) return;

    let qtySpan = btn.parentElement.querySelector(".qty");
    let priceEl = btn.closest(".divcart").querySelector(".price-chose");

    if (action === "increase") {
        product.counter += 1;
    }
    else if (action === "decrease") {
        product.counter -= 1;

        if (product.counter <= 0) {

            btn.closest(".divcart").remove();

            itemincart = itemincart.filter(p => p.id !== id);

            localStorage.setItem("CartIn", JSON.stringify(itemincart));

            badge.innerHTML = itemincart.length;

            return; 
        }
    }

    qtySpan.innerHTML = product.counter;
    priceEl.innerHTML = `price: $${product.price * product.counter}`;

    localStorage.setItem("CartIn", JSON.stringify(itemincart));
}


//////////////////////////////////////////////////////////// add to fav
let FavCArt=[]
function AddToFav(id,heart){
    let choseFav=products.find((item)=>item.id===id)
    let currentColor = heart.style.color;
    if(currentColor!=="rgba(236, 64, 64, 1)" && currentColor!== "rgb(236, 64, 64)"){
        FavCArt=[...FavCArt,choseFav]
        localStorage.setItem("FavCArt",JSON.stringify(FavCArt))
        heart.style.color="rgba(236, 64, 64, 1)"
    }
    else{
        heart.style.color="black"
        FavCArt=FavCArt.filter((item)=>item.id !==id )
        localStorage.setItem("FavCArt", JSON.stringify(FavCArt));

    }
    
}




/////////////////////////////////////////////////////////////////////////////////////////////


let big_cart_user=document.querySelector(".big-cart-user")
let fa_cart_shopping=document.querySelector(".fa-cart-shopping")
fa_cart_shopping.addEventListener("click",function(){
    if(cartuser!==""){
        if(big_cart_user.style.display=="block"){
            big_cart_user.style.display="none"
        }
        else{
            big_cart_user.style.display="block"
        }
    }
})


// ///////////////////////////////////////////////////////////////////// clear data log out
let userlogout=document.querySelector(".user-btn")

userlogout.addEventListener("click",function(){
    localStorage.clear()
    setTimeout(function(){
        window.location="login.html"
    },1000)
})
////////////////////////////////////////////////////////////////////////


let btnsearch=document.querySelector(".btn-search")
let searchInput = document.querySelector(".search-input");
let searchType = document.querySelector(".search-type");

function searchProducts (){
    let searchtype = searchType.value;
    let searchinput = searchInput.value.trim().toLowerCase();
    let results = [];

    if(searchinput===""){
        return draw(products)
    }

        
    if(searchtype==="name"){
        results=products.filter((x)=>x.name.toLowerCase().includes(searchinput))
    }
    else if(searchtype==="category"){
        results=products.filter((x)=>x.category.toLowerCase().includes(searchinput))
    }

    if (results.length === 0) {
        product.innerHTML = "<p class='text-center mt-4'>No results found.</p>";
    } else {
        draw(results);
    }
}


btnsearch.addEventListener("click", function (e) {
  e.preventDefault();
  searchProducts();
});

searchInput.addEventListener("input", searchProducts);

