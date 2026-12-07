import type { Critic } from "./critic";
import type { Author } from "./authorUser";
import type { Admin } from "./admin";

export type User = Critic | Author | Admin;
