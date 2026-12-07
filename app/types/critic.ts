import { BaseUser } from "./baseUser";

export type Critic = BaseUser & {
  role: "critic";
  isTopCritic: boolean;
};
