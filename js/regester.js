let fname=document.querySelector(".fname")
let lname=document.querySelector(".lname")
let email=document.querySelector("#email")
let password=document.querySelector("#pwd")
let btn=document.querySelector(".btn-submit")


btn.addEventListener("click",function (e){
    e.preventDefault()
    if(fname.value==="" || lname.value===""  ||  email.value==="" || password.value==="" ){
        alert("Please complete the data.")
    }
    else{
        localStorage.setItem("fname",fname.value)
        localStorage.setItem("lname",lname.value)
        localStorage.setItem("email",email.value)
        localStorage.setItem("password",password.value)
        alert("Account created successfully")
        setTimeout(function(){
           window.location="login.html"
        },1000)
    }
})


