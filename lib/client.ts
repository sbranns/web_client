import axios from "axios";
import { CommunityBook } from "../app/types/communityBooks";
import { Favorite } from "../app/types/favorites";

const axiosWithCredentials = axios.create({
  withCredentials: true,
  timeout: 3000000,
});

// created this to see if I could increase the time it gave me to fetch books, cuz I was having issues.
const axiosInstance = axios.create({
  timeout: 3000000,
});

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

const BOOKS_API = `${HTTP_SERVER}/api/books`;
const REVIEWS_API = `${HTTP_SERVER}/api/reviews`;
const AUTHORS_API = `${HTTP_SERVER}/api/authors`;
const USERS_API = `${HTTP_SERVER}/api/users`;
const FOLLOWS_API = `${HTTP_SERVER}/api/follows`;
const COMMUNITY_BOOKS_API = `${HTTP_SERVER}/api/community-books`;

// Books

export const searchBooks = async (query: string, limit: number) => {
  const { data } = await axiosInstance.get(BOOKS_API, {
    params: {
      query,
      limit,
    },
  });

  return data;
};

export const findBookById = async (bookId: string) => {
  const { data } = await axiosInstance.get(`${BOOKS_API}/${bookId}`);

  return data;
};

// Favorites

export const addFavorite = async (
  userId: string,
  book: {
    bookKey: string;
    bookTitle: string;
    bookCoverId: number | null;
    bookCoverUrl?: string;
    bookAuthor: string;
    bookType?: "open-library" | "community";
  },
): Promise<Favorite> => {
  const { data } = await axiosWithCredentials.post(
    `${USERS_API}/${userId}/favorites`,
    book,
  );
  return data;
};

export const removeFavorite = async (
  userId: string,
  bookKey: string,
  bookType: "open-library" | "community" = "open-library",
): Promise<void> => {
  await axiosWithCredentials.delete(`${USERS_API}/${userId}/favorites`, {
    data: { bookKey, bookType },
  });
};

// Reviews

export const fetchAllReviews = async () => {
  const { data } = await axiosInstance.get(REVIEWS_API);

  return data;
};

export const fetchRecentReviews = async (limit: number = 8) => {
  const { data } = await axiosInstance.get(`${REVIEWS_API}/recent`, {
    params: {
      limit,
    },
  });

  return data;
};

export const getAuthorById = async (authorId: string) => {
  const { data } = await axiosInstance.get(
    `${AUTHORS_API}/${authorId.split("/").pop()}`,
  );

  return data;
};

export const findReviewsByBookId = async (
  bookId: string,
  bookType: "open-library" | "community" = "open-library",
) => {
  const { data } = await axiosInstance.get(`${REVIEWS_API}/book/${bookId}`, {
    params: { bookType },
  });

  return data;
};

export const submitReview = async (review: {
  bid: string;
  userId: string;
  review: string;
  rating: number;
  author: string;
  title: string;
  coverId: number | null;
  coverUrl?: string;
  bookType?: "open-library" | "community";
}) => {
  const { data } = await axiosWithCredentials.post(`${REVIEWS_API}`, review);

  return data;
};

export const deleteReview = async (reviewId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${REVIEWS_API}/${reviewId}`,
  );

  return data;
};

// Users

export const findAllUsers = async () => {
  const { data } = await axiosWithCredentials.get(`${USERS_API}`);
  return data;
};

export const findUserById = async (userId: string) => {
  const { data } = await axiosInstance.get(`${USERS_API}/${userId}`);

  return data;
};

export const findUserFavorites = async (userId: string, limit?: number) => {
  const { data } = await axiosInstance.get(`${USERS_API}/${userId}/favorites`, {
    params: limit ? { limit } : {},
  });

  return data;
};

export const findUserReviews = async (userId: string, limit?: number) => {
  const { data } = await axiosInstance.get(`${USERS_API}/${userId}/reviews`, {
    params: limit ? { limit } : {},
  });

  return data;
};

export const signup = async (user: {
  username: string;
  password: string;
  email: string;
  phone: string;
  profileImage: string;
  role: string;
}) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/register`,
    user,
  );

  return response.data;
};

export const signin = async (credentials: {
  username: string;
  password: string;
}) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/login`,
    credentials,
  );

  return response.data;
};

export const logout = async () => {
  const { data } = await axiosWithCredentials.post(`${USERS_API}/logout`);
  return data;
};

export const profile = async () => {
  const response = await axiosWithCredentials.get(`${USERS_API}/profile`);

  return response.data;
};

export const updateProfile = async (
  userId: string,
  updates: {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    bio: string;
    showName: boolean;
    role?: string;
  },
) => {
  const response = await axiosWithCredentials.put(
    `${USERS_API}/profile/${userId}`,
    updates,
  );

  return response.data;
};

// followers

export const findFollowersById = async (userId: string) => {
  const { data } = await axiosInstance.get(`${USERS_API}/${userId}/followers`);

  return data;
};

export const findFollowingById = async (userId: string) => {
  const { data } = await axiosInstance.get(`${USERS_API}/${userId}/following`);

  return data;
};

export const createFollow = async (followerId: string, followingId: string) => {
  const { data } = await axiosInstance.post(`${FOLLOWS_API}`, {
    followerId,
    followingId,
  });

  return data;
};

export const deleteFollow = async (followerId: string, followingId: string) => {
  const { data } = await axiosInstance.delete(`${FOLLOWS_API}`, {
    data: { followerId, followingId },
  });

  return data;
};

// community books

export const findAllCommunityBooks = async (): Promise<CommunityBook[]> => {
  const { data } = await axiosInstance.get(COMMUNITY_BOOKS_API);
  return data;
};

export const findCommunityBookById = async (bookId: string) => {
  const { data } = await axiosInstance.get(`${COMMUNITY_BOOKS_API}/${bookId}`);
  return data;
};

export const findCommunityBooksByAuthor = async (authorId: string) => {
  const { data } = await axiosInstance.get(
    `${HTTP_SERVER}/api/authors/${authorId}/community-books`,
  );
  return data;
};

export const createCommunityBook = async (book: Partial<CommunityBook>) => {
  const { data } = await axiosWithCredentials.post(COMMUNITY_BOOKS_API, book);
  return data;
};

export const updateCommunityBook = async (
  bookId: string,
  updates: Partial<CommunityBook>,
) => {
  const { data } = await axiosWithCredentials.put(
    `${COMMUNITY_BOOKS_API}/${bookId}`,
    updates,
  );
  return data;
};

export const deleteCommunityBook = async (bookId: string) => {
  await axiosWithCredentials.delete(`${COMMUNITY_BOOKS_API}/${bookId}`);
};

// Watchlist

export const addToWatchlist = async (userId: string) => {
  const { data } = await axiosWithCredentials.post(
    `${USERS_API}/${userId}/watchlist`,
  );

  return data;
};

export const removeFromWatchlist = async (userId: string) => {
  const { data } = await axiosWithCredentials.delete(
    `${USERS_API}/${userId}/watchlist`,
  );

  return data;
};

// Critic

export const updateTopCritic = async (userId: string, isTopCritic: boolean) => {
  const { data } = await axiosWithCredentials.put(
    `${USERS_API}/${userId}/top-critic`,
    { isTopCritic },
  );

  return data;
};
