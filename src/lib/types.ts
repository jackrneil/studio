export type User = {
  id: string;
  name: string;
  avatarId: string;
  email: string;
  status: 'Active' | 'Blocked';
  posts: number;
};

export type Post = {
  id: string;
  owner: string;
  ownerAvatarId: string;
  caption: string;
  likes: number;
  comments: number;
  status: 'Active' | 'Flagged' | 'Hidden';
};

export type Report = {
  id: string;
  reporter: string;
  reporterAvatarId: string;
  reportedUser: string;
  reportedUserAvatarId: string;
  reason: string;
  date: string;
};
