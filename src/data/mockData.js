// Mock data - scaled to simulate ~100k user engagement (1000 likes, 100 dislikes, 900 score, etc.)

const NAMES = ['Alex', 'Jordan', 'Sam', 'Riley', 'Casey', 'Morgan', 'Taylor', 'Blake', 'Jordan', 'Quinn', 'Reese', 'Avery', 'Dakota', 'Skyler', 'Cameron', 'Parker', 'River', 'Phoenix', 'Rowan', 'Sage'];
const BIOS = ['Artist & photographer 📸', 'Capturing moments', 'Design enthusiast', 'Painter by day', 'Street photography lover', 'Nature explorer', 'Creative soul', 'Photo addict', 'Visual storyteller', 'Light chaser'];

function genUsers(count) {
  const base = [
    { id: '1', username: 'alex_creates', displayName: 'Alex', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=alex', bio: 'Artist & photographer 📸' },
    { id: '2', username: 'jordan_shots', displayName: 'Jordan', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=jordan', bio: 'Capturing moments one frame at a time' },
    { id: '3', username: 'sam_visuals', displayName: 'Sam', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=sam', bio: 'Design enthusiast • Coffee addict' },
    { id: '4', username: 'riley_art', displayName: 'Riley', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=riley', bio: 'Painter by day, doodler by night' },
    { id: '5', username: 'casey_lens', displayName: 'Casey', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=casey', bio: 'Street photography lover' },
  ];
  for (let i = 6; i <= count; i++) {
    const name = NAMES[(i - 1) % NAMES.length];
    const seed = `user${i}`;
    base.push({
      id: String(i),
      username: `${name.toLowerCase()}_${i}`,
      displayName: name + (i > 20 ? ` ${i}` : ''),
      avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}`,
      bio: BIOS[(i - 1) % BIOS.length],
    });
  }
  return base;
}

export const users = genUsers(100);

// Scaled: 1000 likes, 100 dislikes = 900 score. type: photo | video | tell
export const posts = [
  { id: '1', userId: '1', type: 'photo', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600', caption: 'Sunset from my window 🌅', likes: 12400, dislikes: 320, createdAt: '2025-03-20T14:30:00' },
  { id: '2', userId: '2', type: 'photo', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', caption: 'Mountain view from the hike today', likes: 8920, dislikes: 180, createdAt: '2025-03-21T09:15:00' },
  { id: '3', userId: '3', type: 'photo', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', caption: 'Morning coffee setup ☕', likes: 15600, dislikes: 420, createdAt: '2025-03-21T07:00:00' },
  { id: '4', userId: '4', type: 'photo', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600', caption: 'Finished this painting last night', likes: 20300, dislikes: 510, createdAt: '2025-03-19T22:45:00' },
  { id: '5', userId: '5', type: 'photo', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600', caption: 'City lights never get old', likes: 7820, dislikes: 210, createdAt: '2025-03-20T21:00:00' },
  { id: '6', userId: '1', type: 'photo', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600', caption: 'New desk setup for creative work', likes: 11200, dislikes: 290, createdAt: '2025-03-18T11:20:00' },
  { id: '7', userId: '2', type: 'photo', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600', caption: 'Lake vibes 🏞️', likes: 9520, dislikes: 150, createdAt: '2025-03-17T15:30:00' },
  { id: '8', userId: '4', type: 'photo', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600', caption: 'Golden hour magic ✨', likes: 18200, dislikes: 380, createdAt: '2025-03-16T18:00:00' },
  { id: '9', userId: '3', type: 'photo', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600', caption: 'Foggy morning vibes', likes: 8400, dislikes: 220, createdAt: '2025-03-15T08:30:00' },
  { id: '10', userId: '1', type: 'photo', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600', caption: 'Beach day 🌊', likes: 13500, dislikes: 340, createdAt: '2025-03-14T14:00:00' },
  { id: '11', userId: '4', type: 'photo', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600', caption: 'This one went viral?! Thank you all 🙏🏆', likes: 89200, dislikes: 1200, createdAt: '2025-03-22T10:00:00' },
  { id: '12', userId: '2', type: 'video', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600', caption: 'Full hike timelapse 🏔️', likes: 23400, dislikes: 580, createdAt: '2025-03-21T12:00:00' },
  { id: '13', userId: '3', type: 'video', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600', caption: 'Latte art process ☕', likes: 18700, dislikes: 420, createdAt: '2025-03-20T08:00:00' },
  { id: '14', userId: '1', type: 'video', video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', thumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600', caption: 'Sunset time-lapse from my balcony', likes: 31200, dislikes: 690, createdAt: '2025-03-19T18:30:00' },
  { id: '15', userId: '5', type: 'tell', text: 'Sometimes the best shots happen when you least expect it. Had my camera in the bag, saw this light, and knew I had 30 seconds max. That\'s photography. ✨', likes: 5400, dislikes: 90, createdAt: '2025-03-21T14:00:00' },
  { id: '16', userId: '4', type: 'tell', text: 'Remember: your art doesn\'t need to be perfect. It needs to be yours. Every brushstroke, every "mistake" — that\'s what makes it real. 🎨', likes: 8900, dislikes: 180, createdAt: '2025-03-20T16:00:00' },
  { id: '17', userId: '2', type: 'tell', text: 'The mountains don\'t care about your deadlines. They\'ve been here for millions of years. Sometimes you just have to slow down and look. 🏔️', likes: 6200, dislikes: 120, createdAt: '2025-03-18T09:00:00' },
  { id: '18', userId: '3', type: 'tell', text: 'Third coffee of the day. No regrets. The creative process demands fuel. ☕ What\'s your fuel?', likes: 4100, dislikes: 80, createdAt: '2025-03-17T11:30:00' },
];

// follows: { followerId } follows { followingId }
export const follows = [
  { followerId: '1', followingId: '2' },
  { followerId: '1', followingId: '3' },
  { followerId: '1', followingId: '4' },
  { followerId: '2', followingId: '1' },
  { followerId: '2', followingId: '3' },
  { followerId: '2', followingId: '5' },
  { followerId: '3', followingId: '1' },
  { followerId: '3', followingId: '4' },
  { followerId: '4', followingId: '1' },
  { followerId: '4', followingId: '2' },
  { followerId: '5', followingId: '1' },
  { followerId: '5', followingId: '3' },
];

export const messages = [
  { id: 'm1', senderId: '2', receiverId: '1', text: 'Hey! Loved that sunset pic', createdAt: '2025-03-20T15:30:00' },
  { id: 'm2', senderId: '1', receiverId: '2', text: 'Thanks! 🌅', createdAt: '2025-03-20T15:35:00' },
  { id: 'm3', senderId: '2', receiverId: '1', text: 'Where was that taken?', createdAt: '2025-03-20T15:36:00' },
  { id: 'm4', senderId: '1', receiverId: '2', text: 'From my apartment window', createdAt: '2025-03-20T15:40:00' },
  { id: 'm5', senderId: '3', receiverId: '1', text: 'Your coffee setup is goals', createdAt: '2025-03-21T08:00:00' },
  { id: 'm6', senderId: '1', receiverId: '3', text: 'Haha thanks! Took a while to get it right', createdAt: '2025-03-21T08:15:00' },
  { id: 'm7', senderId: '4', receiverId: '1', text: 'Thanks for the comment on my painting!', createdAt: '2025-03-20T10:00:00' },
  { id: 'm8', senderId: '1', receiverId: '4', text: 'No problem, it really is amazing', createdAt: '2025-03-20T10:30:00' },
];

export const comments = [
  { id: '1', postId: '1', userId: '2', text: 'Wow, that lighting is incredible!', createdAt: '2025-03-20T15:00:00' },
  { id: '2', postId: '1', userId: '4', text: 'Need to visit that spot sometime 👀', createdAt: '2025-03-20T16:22:00' },
  { id: '3', postId: '2', userId: '1', text: 'Which trail is this?', createdAt: '2025-03-21T10:00:00' },
  { id: '4', postId: '2', userId: '2', text: 'It\'s the blue ridge trail - highly recommend!', createdAt: '2025-03-21T10:15:00' },
  { id: '5', postId: '3', userId: '5', text: 'That latte art though 🔥', createdAt: '2025-03-21T08:30:00' },
  { id: '6', postId: '3', userId: '3', text: 'Thanks! Took me 3 tries lol', createdAt: '2025-03-21T09:00:00' },
  { id: '7', postId: '4', userId: '1', text: 'The colors are amazing', createdAt: '2025-03-20T09:00:00' },
  { id: '8', postId: '4', userId: '4', text: 'Appreciate it! Used a new palette', createdAt: '2025-03-20T12:30:00' },
  { id: '9', postId: '4', userId: '3', text: 'Where can I get a print?', createdAt: '2025-03-21T11:00:00' },
];
