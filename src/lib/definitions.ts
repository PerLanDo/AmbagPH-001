export type User = {
  id: string;
  name: string;
  avatarUrl: string; // Placeholder ID from placeholder-images.json
  isVerified: boolean;
};

export type Campaign = {
  id: string;
  title: string;
  story: string;
  targetAmount: number;
  currentAmount: number;
  category: 'Health' | 'Education' | 'Livelihood' | 'Environment' | 'Community' | 'Disaster Relief';
  region: 'Luzon' | 'Visayas' | 'Mindanao';
  imageUrl: string; // Placeholder ID from placeholder-images.json
  creatorId: string;
  dateCreated: string;
};

export type Donation = {
  id: string;
  campaignId: string;
  userId: string;
  amount: number;
  isAnonymous: boolean;
  date: string;
};

export type Update = {
  id: string;
  campaignId: string;
  title: string;
  content: string;
  imageUrl?: string; // Placeholder ID from placeholder-images.json
  date: string;
};

export type Comment = {
  id: string;
  campaignId: string;
  userId: string;
  content: string;
  date: string;
};
