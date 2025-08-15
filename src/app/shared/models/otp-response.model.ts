
export interface User {
  id: number;
  name: string;
  mobile: string;
  created_at: string;
}
export interface OtpResponse {
  message: string;
  success?: boolean;
  user?: User;  
  citizen?: {
    name: string;
    mobile: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
}
