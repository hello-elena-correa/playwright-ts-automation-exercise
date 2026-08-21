export interface SignUpUser {
  title?: "Mr" | "Mrs";
  name: string;
  email: string;
  password: string;
  dateOfBirth?: {
    day: string;
    month: string;
    year: string;
  };
  newsletterSignUpCheck?: boolean;
  specialOfferCheck?: boolean;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}
