export type UserRole = "critic" | "author" | "admin";

export type BaseUser = {
  _id: string;
  username: string;
  password: string;
  email: string;
  phone: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  profileImage?: string;
  dateJoined: string;
  showName?: boolean;
};
