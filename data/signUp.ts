import { SignUpUser } from "../types/SignUpUser.js";

export const SIGNUP_DATA = {
  authPage: {
    name: "Ele",
    email: "aspirinaroza@gmail.com",
  },

  signUpPage: {
    basicUser: {
      name: "Ele",
      email: "aspirinaroza@gmail.com",
      password: "test",
      firstName: "Ele",
      lastName: "Roza",
      address1: "Little house",
      country: "United States",
      state: "CA",
      city: "Los Angeles",
      zipcode: "90005",
      mobileNumber: "0000000000",
    },

    completeUser: {
      title: "Mrs",
      name: "Ele",
      email: "aspirinaroza@gmail.com",
      password: "test",
      dateOfBirth: {
        day: "29",
        month: "April",
        year: "1994",
      },
      newsletterSignUpCheck: true,
      specialOfferCheck: true,
      firstName: "Ele",
      lastName: "Roza",
      company: "The biggest one",
      address1: "Little house",
      address2: "Avenue",
      country: "United States",
      state: "CA",
      city: "Los Angeles",
      zipcode: "90005",
      mobileNumber: "0000000000",
    } satisfies SignUpUser,
  },
};
