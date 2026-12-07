import { BaseUser } from "./baseUser";

export type Author = BaseUser & {
  role: "author";
  genres?: string[];
};
