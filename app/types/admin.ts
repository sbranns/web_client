import { BaseUser } from "./baseUser";

export type Admin = BaseUser & {
  role: "admin";
  watchlist?: string[];
};
