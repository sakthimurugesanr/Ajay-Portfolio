const fokxx = 'THE FOKXX COMPANY';
const bodhi = 'Bodhi Mind Care Hospital';
const archadius = 'Archadius Properties';
const pembroke = 'Pembroke Stays';
const nals = 'NALS';

type ArtworkLabel = [title: string, category: string, brand?: string];

export const artworkLabels: Record<string, ArtworkLabel> = {
  'IMG-2025.jpg': ['Kumaraguru Villas Launch', 'Real estate promotion', archadius],
  'IMG-2025120.jpg': ['Step Outside Your Comfort Zone', 'Adventure promotion', nals],
  'IMG-20251205-WA0022.jpg': ['Stress Myths and Facts', 'Mental health awareness', bodhi],
  'IMG-20251205-WA0023.jpg': ['Build a Brand That Speaks', 'Brand education', fokxx],
  'IMG-20251205-WA0029.jpg': ['Gratitude as Self-Care', 'Mental health awareness', bodhi],
  'IMG-20251205-WA0030.jpg': ['Escape to the Hills of Coonoor', 'Hospitality promotion', pembroke],
  'IMG-20251205-WA0034.jpg': ['Sleep for Your Mind and Body', 'Mental health awareness', bodhi],
  'IMG-20251205-WA0035.jpg': ['Mind Full or Mindful?', 'Mental health awareness', bodhi],
  'IMG-20251205-WA0038.jpg': ['Pembroke Villa in the Hills', 'Hospitality promotion', pembroke],
  'IMG-20251205-WA0039.jpg': ['Peace and Luxury at Pembroke Villa', 'Hospitality promotion', pembroke],
  'IMG-20251205-WA0028.jpg': ['A Winning Brand Growth Strategy', 'Marketing education', fokxx],
  'IMG-20251205-WA0031.jpg': ['Why Your Business Should Run Ad Campaigns', 'Marketing education', fokxx],
  'IMG-20251205-WA0036.jpg': ['Grow More With Us', 'Agency services promotion', fokxx],
  'IMG-20251205-WA0.jpg': ['Labour Day Tribute', 'Commemorative graphic', archadius],
  'IMG-20251205-WA0014.jpg': ['Eid al-Fitr Greetings', 'Festival greeting', fokxx],
  'IMG-20251205-WA0015.jpg': ['Good Friday Reflection', 'Holiday graphic', bodhi],
  'IMG-20251205-WA0019.jpg': ['Eid al-Adha Greetings', 'Festival greeting', bodhi],
  'IMG-20251205-WA0020.jpg': ['Pongal Greetings', 'Festival greeting', 'BLS360'],
  'IMG-20251205-WA0021.jpg': ['International Women’s Day Tribute', 'Commemorative graphic', fokxx],
  'IMG-20251205-WA0024.jpg': ['Muharram Greetings', 'Holiday graphic', bodhi],
  'IMG-20251205-WA0027.jpg': ['Diwali and Peace of Mind', 'Festival greeting', bodhi],
  'IMG-20251205-WA0032.jpg': ['Independence Day Adventure', 'Commemorative graphic', nals],
  'IMG-20251205-WA0037.jpg': ['Independence Day Historical Collage', 'Commemorative graphic', fokxx],
  'IMG-20251205.jpg': ['Ugadi Greetings', 'Festival greeting', archadius],
  'IMG-20251205-WA0004.jpg': ['Pause, Reflect, Innovate', 'Creative thinking', fokxx],
  'IMG-20251205-WA0005.jpg': ['Why Instagram Saves Matter', 'Social media tips'],
  'IMG-20251205-WA0006.jpg': ['What Would Your Brand Sound Like?', 'Brand voice'],
  'IMG-20251205-WA0007.jpg': ['Brand Design and Well-Being', 'Brand commentary', fokxx],
  'IMG-20251205-WA0008.jpg': ['Consistency, Engagement, and Insights', 'Social media tips', fokxx],
};

export const carouselLabels: Record<string, { category: string; brand: string; slides: string[] }> = {
  Brand: { category: 'Brand education', brand: fokxx, slides: [
    'What Makes a Brand?', 'A Brand Is Trust', 'A Brand Is a Promise', 'Your Reputation Beyond the Room',
    'Shared Values Build Loyalty', 'Build a Brand That Speaks',
  ] },
  'Brand Strategy': { category: 'Brand strategy', brand: fokxx, slides: [
    'Build a Powerful Brand Strategy', 'Define Who You Are', 'Find Your Unique Selling Proposition',
    'Create a Mission Statement', 'List Your Core Values', 'Identify Your Ideal Customer', 'Follow for More Branding Tips',
  ] },
  'Color Psychology': { category: 'Color psychology', brand: fokxx, slides: [
    'How Colour Influences the Mind', 'Blue and Trust', 'White and Clarity', 'Black and Elegance',
    'Red and Energy', 'Yellow and Optimism', 'Pink and Warmth', 'Grey and Sophistication',
    'Brown and Comfort', 'Green and Growth', 'Purple and Imagination', 'Orange and Creativity',
    'Follow for More Design Insights',
  ] },
  'Stress Relief Tips': { category: 'Mental health awareness', brand: bodhi, slides: [
    'Stress Relief Tips', 'Practice Mindfulness and Meditation', 'Stay Active', 'Talk It Out',
    'Prioritize Rest', 'Organize and Plan', 'Make Time for Self-Care', 'Find More Mental Health Support',
  ] },
  'Well-being for Kids & Families': { category: 'Family well-being', brand: bodhi, slides: [
    'Emotional Strength and Well-Being', 'Shine Inside Activities for Kids', 'Parent–Child Bonding Activities',
    'Puppet Shows for Kids', 'Find More Family Well-Being Tips',
  ] },
};

export const reelLabels: Record<string, [title: string, brand?: string]> = {
  'Archadius Video 1.mp4': ['Prime Locations and Property Features', archadius],
  'Archadius Video 2.mp4': ['Your New Home in View', archadius],
  'Archadius Video 3.mp4': ['From Groundwork to Foundation', archadius],
  'Archadius Video 4.mp4': ['Investing in Gold or Land', archadius],
  'BMCH Video 1.mp4': ['How Comparison Can Undermine Purpose', bodhi],
  'BMCH Video 2.mp4': ['Understanding Repeated Thoughts and Actions', bodhi],
  'BMCH Video 3.mp4': ['School Visit Recap', bodhi],
  'BMCH Video 4.mp4': ['Nighttime Worry and Mental Health', bodhi],
  'BMCH Video 5.mp4': ['Outdoor Games and Well-Being', bodhi],
  'BMCH Video 6.mp4': ['Walkathon for a Clearer Mind', bodhi],
  'Fokxx Video 1.mp4': ['A Moment to Remember', fokxx],
  'Nals Video 1.mp4': ['Outbound Training Program', nals],
  'Nals Video 2.mp4': ['Adventure Is Calling', nals],
  'Nals Video 3.mp4': ['A Conversation About Food Addiction', nals],
  'Nals Video 4.mp4': ['Climbing Wall and Event Highlights', nals],
  'women_s wear.mp4': ['Summer Womenswear Lookbook'],
};
