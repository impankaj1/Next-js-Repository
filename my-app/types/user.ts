export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  kycStatus: string;
  token?: string;
}
