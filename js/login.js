let email=document.querySelector("#email")
let password=document.querySelector("#pwd")
let btnlogin=document.querySelector(".login-submit")

btnlogin.addEventListener("click",function(e){
    e.preventDefault()
    if(email.value==="" || password.value===""){
        alert("Please complete the data.")
    }
    else{
        if(email.value===localStorage.getItem("email").trim() && password.value===localStorage.getItem("password")){
            setTimeout(function(){
                window.location="index.html"
            },1000)
        }
        else{
            alert("data is wrong")
        }
    }
})