var form = document.getElementById("myform")

form.addEventListener("submit",function(event){
event.preventDefault()

let name=document.getElementById("name").ariaValueMax.trim()
let  email= document.getElementById("email").ariaValueMax.trim()
let  password= document.getElementById("password").ariaValueMax.trim()

let errormsg="";

if(name===""){
    errormsg="name please";
}
else if(!email.includes("@")){
    errormsg="please enter a valid email.";
}
else if (password.length < 6) {
    errormsg = "password must be at least 6 charecters.";
}
if(errormsg){
    document.getElementById("error").textContent = errormsg
}
else{
    document.getElementById("error").textContent="";
    alert("form has been submitted successfully");
}
})