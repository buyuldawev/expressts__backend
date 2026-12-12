
export interface IUser {
  full_name: string;
  phone_number: string;
  upi: number
  birthday?: Date | null;
  password: string;
}
