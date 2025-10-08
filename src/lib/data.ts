import { Campaign, User, Donation, Update, Comment } from './definitions';

export const users: User[] = [
  { id: 'user-1', name: 'Maria Dela Cruz', avatarUrl: 'user-avatar-1', isVerified: true },
  { id: 'user-2', name: 'Juan Santos', avatarUrl: 'user-avatar-2', isVerified: true },
  { id: 'user-3', name: 'Ana Reyes', avatarUrl: 'user-avatar-3', isVerified: false },
  { id: 'user-4', name: 'Luis Garcia', avatarUrl: 'user-avatar-4', isVerified: false },
  { id: 'user-5', name: 'Elena Gomez', avatarUrl: 'user-avatar-5', isVerified: false },
  { id: 'user-6', name: 'Carlos Tan', avatarUrl: 'user-avatar-6', isVerified: false },
];

export const campaigns: Campaign[] = [
  {
    id: 'campaign-1',
    title: 'Help Fund Lola Maria\'s Medical Expenses',
    story: 'Lola Maria is an 80-year-old grandmother from Cebu who urgently needs a heart operation. She has been a pillar of her community, taking care of her grandchildren and helping neighbors. The total cost of the surgery and post-operative care is PHP 250,000. Your small contribution can give her a new lease on life. Every peso counts towards helping Lola Maria get the care she desperately needs.',
    targetAmount: 250000,
    currentAmount: 75000,
    category: 'Health',
    region: 'Visayas',
    imageUrl: 'campaign-health-1',
    creatorId: 'user-1',
    dateCreated: '2024-06-15T09:00:00Z',
  },
  {
    id: 'campaign-2',
    title: 'Support Young Coders in Tondo',
    story: 'We are launching a coding bootcamp for underprivileged youth in Tondo, Manila. Our goal is to provide them with valuable tech skills to open up job opportunities. We need to raise PHP 150,000 to purchase 10 secondhand laptops and cover internet costs for 6 months. By supporting this campaign, you are investing in the future of these bright young minds.',
    targetAmount: 150000,
    currentAmount: 120000,
    category: 'Education',
    region: 'Luzon',
    imageUrl: 'campaign-education-1',
    creatorId: 'user-2',
    dateCreated: '2024-07-01T14:30:00Z',
  },
  {
    id: 'campaign-3',
    title: 'Rebuild a Sari-Sari Store in Davao',
    story: 'A recent fire destroyed Mang Jose\'s small sari-sari store, his family\'s only source of income. We are raising PHP 50,000 to help him rebuild and restock his store. Mang Jose has been a beloved figure in his neighborhood, and this store is vital for the local community. Let\'s help him get back on his feet.',
    targetAmount: 50000,
    currentAmount: 15000,
    category: 'Livelihood',
    region: 'Mindanao',
    imageUrl: 'campaign-livelihood-1',
    creatorId: 'user-1',
    dateCreated: '2024-07-10T11:00:00Z',
  },
  {
    id: 'campaign-4',
    title: 'Clean Up Drive for Pasig River',
    story: 'Join us in our mission to rehabilitate the Pasig River. We are organizing a massive clean-up drive and need funds to procure cleaning equipment, safety gear for volunteers, and waste disposal services. Our target is PHP 100,000. A cleaner river means a healthier environment for everyone in Metro Manila.',
    targetAmount: 100000,
    currentAmount: 95000,
    category: 'Environment',
    region: 'Luzon',
    imageUrl: 'campaign-environment-1',
    creatorId: 'user-2',
    dateCreated: '2024-05-20T08:00:00Z',
  },
  {
    id: 'campaign-5',
    title: 'School Supplies for Children in Agusan',
    story: 'Many children in remote areas of Agusan del Sur lack basic school supplies. We aim to provide 500 students with a complete set of notebooks, pens, and a school bag. A small donation of PHP 300 can sponsor one child. Help us equip these kids for a better future.',
    targetAmount: 150000,
    currentAmount: 30000,
    category: 'Education',
    region: 'Mindanao',
    imageUrl: 'campaign-education-1',
    creatorId: 'user-1',
    dateCreated: '2024-07-22T18:00:00Z',
  },
  {
    id: 'campaign-6',
    title: 'Community Kitchen for Marawi',
    story: 'We are establishing a community kitchen to provide hot meals for families still displaced by the Marawi siege. A donation of PHP 1,000 can feed a family of five for a week. We are raising PHP 300,000 to operate the kitchen for three months.',
    targetAmount: 300000,
    currentAmount: 280000,
    category: 'Community',
    region: 'Mindanao',
    imageUrl: 'campaign-community-1',
    creatorId: 'user-2',
    dateCreated: '2024-07-18T10:00:00Z',
  },
];

export const donations: Donation[] = [
  { id: 'donation-1', campaignId: 'campaign-1', userId: 'user-3', amount: 500, isAnonymous: false, date: '2024-06-16T10:00:00Z' },
  { id: 'donation-2', campaignId: 'campaign-1', userId: 'user-4', amount: 1000, isAnonymous: true, date: '2024-06-17T11:30:00Z' },
  { id: 'donation-3', campaignId: 'campaign-2', userId: 'user-5', amount: 2500, isAnonymous: false, date: '2024-07-02T15:00:00Z' },
  { id: 'donation-4', campaignId: 'campaign-1', userId: 'user-6', amount: 200, isAnonymous: false, date: '2024-06-18T14:00:00Z' },
  { id: 'donation-5', campaignId: 'campaign-2', userId: 'user-3', amount: 5000, isAnonymous: false, date: '2024-07-05T18:00:00Z' },
];

export const updates: Update[] = [
    {
        id: 'update-1',
        campaignId: 'campaign-1',
        title: 'First Milestone Reached!',
        content: 'Thank you to all our early donors! We have reached 30% of our goal. Lola Maria has been scheduled for her initial check-ups. Your support gives us so much hope.',
        imageUrl: 'campaign-update-1',
        date: '2024-06-25T17:00:00Z'
    },
    {
        id: 'update-2',
        campaignId: 'campaign-2',
        title: 'Laptops Have Arrived!',
        content: 'We\'ve successfully purchased the first batch of 5 laptops for our aspiring coders. The students are incredibly excited to start their classes next week! This wouldn\'t be possible without you.',
        imageUrl: 'campaign-update-2',
        date: '2024-07-20T12:00:00Z'
    }
];

export const comments: Comment[] = [
    {
        id: 'comment-1',
        campaignId: 'campaign-1',
        userId: 'user-3',
        content: 'Praying for Lola Maria\'s successful operation. God bless!',
        date: '2024-06-16T10:05:00Z'
    },
    {
        id: 'comment-2',
        campaignId: 'campaign-1',
        userId: 'user-4', // Anonymous donation
        content: 'Happy to help a fellow Cebuano.',
        date: '2024-06-17T11:35:00Z'
    },
    {
        id: 'comment-3',
        campaignId: 'campaign-2',
        userId: 'user-5',
        content: 'This is an amazing initiative! The youth is our future.',
        date: '2024-07-02T15:10:00Z'
    }
];

export const campaignCategories = [
  'All', 'Health', 'Education', 'Livelihood', 'Environment', 'Community', 'Disaster Relief'
];

export const campaignRegions = [
  'All', 'Luzon', 'Visayas', 'Mindanao'
];
