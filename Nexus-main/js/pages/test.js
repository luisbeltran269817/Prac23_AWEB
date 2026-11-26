import AuthService from "../services/AuthService.js";

const user = AuthService.isAuthenticate()
console.log(user);
