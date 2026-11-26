export interface SignupPayload {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}
