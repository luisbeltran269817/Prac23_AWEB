import AuthService from "../services/AuthService.js"

document.addEventListener("DOMContentLoaded", ()=>{
    const loginForm = document.getElementById("login-form")

    if(loginForm){
        loginForm.addEventListener("submit", async (e)=>{
            //evitar comportamiento por defecto del formulario
            e.preventDefault()
            //para hacer la peticion con codigo js
            const username = document.getElementById("username").value
            const password = document.getElementById("password").value

            try{
                await AuthService.login(username, password)
                window.location.href = "index.html"
            }catch (error){
                alert(error.message)
            }
        })
    }
})