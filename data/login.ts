import { SIGNUP_DATA } from "./signUp.js";

export const LOGIN_DATA = {
  validUser: { 
    email: SIGNUP_DATA.signUp.basicUser.email,
    password: SIGNUP_DATA.signUp.basicUser.password
  },

  invalidUser: {
    email: "soyuncorreocualquiera@gmail.com",
    password: "vacio"
  }
};