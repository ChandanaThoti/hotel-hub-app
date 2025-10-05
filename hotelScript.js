// let registerForm=document.getElementById("registerForm")
//         registerForm.addEventListener("submit",function (e){
//         e.preventDefault();
//         var userName=document.getElementById("userName").value
//         var email=document.getElementById("email").value
//         var passWord=document.getElementById("password").value
//         var confirmPassword=document.getElementById("confirm").value
//         
//         if (userName.trim()==" " && userName.length<3){
//             return false
//         }
//         if(!pattern.test(email)){
//             alert("Please enter a valid email address")
//             return false
//         }
//         if(passWord.length<8){
//             alert("Password is leass than 8")
//             return false
//         }
//         if(passWord!=confirmPassword){
            
//             alert("Password does not match");
//             return false
//         }
        
//         const User={
//             userName:userName,
//             email:email,
//             passWord:passWord,
//         };
//         localStorage.setItem(email,JSON.stringify(User))
//         localStorage.setItem("user", email);
//         alert("Registred Successfully....")
//         window.location="Home.html"
//         registerForm.reset()
//     })
    
let registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var userName = document.getElementById("userName").value;
    var email = document.getElementById("email").value;
    var passWord = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirm").value;

    if (passWord !== confirmPassword) {
        alert("Passwords do not match.");
        return false;     }
    const User = {
        userName: userName,
        email: email,
        passWord: passWord,
    };
    localStorage.setItem(email, JSON.stringify(User));
    localStorage.setItem("user", email);

    alert("Registered Successfully...");
    window.location = "Home.html";
    registerForm.reset();
});
var pattern="^[a-z A-Z][a-z A-Z 0-9 /.$]+@[a-z A-Z]+/.[a-z A-Z]{2,}$"