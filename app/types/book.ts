export type AuthorReference = {
  author: {
    key: string;
  };
};

export type Book = {
  key: string;
  title: string;
  cover_i?: number;
  covers?: number[];
  author_name?: string[];
  authors?: AuthorReference[];
  first_publish_date?: string;
  first_publish_year?: number;
  description?:
    | string
    | {
        type?: {
          key?: string;
        };
        value: string;
      };
};
