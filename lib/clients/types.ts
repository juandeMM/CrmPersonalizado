export type Comment = {
  id: string;
  text: string;
  createdAt: string;
};

export type Project = {
  id: string;
  name: string;
  comments: Comment[];
};

export type Client = {
  id: string;
  name: string;
  projects: Project[];
};
