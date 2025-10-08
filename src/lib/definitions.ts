export type User = {
  id: string;
  userType: 'donor' | 'recipient';
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profilePicture?: string;
  isVerified: boolean;
  verificationDocumentUrl?: string;
};

export type Campaign = {
  id: string;
  title: string;
  story: string;
  targetAmount: number;
  currentAmount: number;
  category: 'Health' | 'Education' | 'Livelihood' | 'Environment' | 'Community' | 'Disaster Relief';
  region: 'Luzon' | 'Visayas' | 'Mindanao';
  mediaUrls?: string[];
  recipientId: string;
  createdAt: string;
};

export type Donation = {
  id: string;
  campaignId: string;
  donorId: string;
  amount: number;
  isAnonymous: boolean;
  donationDate: string;
  paymentMethod: string;
  transactionId: string;
};

export type Update = {
  id: string;
  campaignId: string;
  text: string;
  photoUrl?: string; 
  createdAt: string;
};

export type Comment = {
  id: string;
  campaignId: string;
  userId: string;
  text: string;
  createdAt: string;
};
