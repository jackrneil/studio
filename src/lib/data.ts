import type { User, Post, Report } from './types';

export const users: User[] = [
  { id: 'usr-001', name: 'Olivia Martin', avatarId: 'user-avatar-1', email: 'olivia.martin@email.com', status: 'Active', posts: 12 },
  { id: 'usr-002', name: 'Jackson Lee', avatarId: 'user-avatar-2', email: 'jackson.lee@email.com', status: 'Active', posts: 5 },
  { id: 'usr-003', name: 'Isabella Nguyen', avatarId: 'user-avatar-3', email: 'isabella.nguyen@email.com', status: 'Blocked', posts: 2 },
  { id: 'usr-004', name: 'William Kim', avatarId: 'user-avatar-4', email: 'will@email.com', status: 'Active', posts: 23 },
  { id: 'usr-005', name: 'Sofia Davis', avatarId: 'user-avatar-5', email: 'sofia.davis@email.com', status: 'Active', posts: 8 },
];

export const posts: Post[] = [
  { id: 'pst-001', owner: 'William Kim', ownerAvatarId: 'user-avatar-4', caption: 'Loving the new collection! #fashion', likes: 152, comments: 12, status: 'Active' },
  { id: 'pst-002', owner: 'Olivia Martin', ownerAvatarId: 'user-avatar-1', caption: 'Street style inspo for today.', likes: 89, comments: 5, status: 'Active' },
  { id: 'pst-003', owner: 'Jackson Lee', ownerAvatarId: 'user-avatar-2', caption: 'This is not fashion related. Please review.', likes: 5, comments: 3, status: 'Flagged' },
  { id: 'pst-004', owner: 'Sofia Davis', ownerAvatarId: 'user-avatar-5', caption: 'Vintage find!', likes: 230, comments: 25, status: 'Active' },
  { id: 'pst-005', owner: 'Isabella Nguyen', ownerAvatarId: 'user-avatar-3', caption: 'My post was hidden', likes: 10, comments: 1, status: 'Hidden' },
];

export const reports: Report[] = [
    { id: 'rep-001', reporter: 'Olivia Martin', reporterAvatarId: 'user-avatar-1', reportedUser: 'Jackson Lee', reportedUserAvatarId: 'user-avatar-2', reason: 'Off-topic content', date: '2023-10-26' },
    { id: 'rep-002', reporter: 'William Kim', reporterAvatarId: 'user-avatar-4', reportedUser: 'Isabella Nguyen', reportedUserAvatarId: 'user-avatar-3', reason: 'Spamming comments', date: '2023-10-25' },
    { id: 'rep-003', reporter: 'Sofia Davis', reporterAvatarId: 'user-avatar-5', reportedUser: 'Jackson Lee', reportedUserAvatarId: 'user-avatar-2', reason: 'Inappropriate language', date: '2023-10-24' },
];
