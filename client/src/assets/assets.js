import logo from './Rosh__1_-removebg-preview.png';
import titlelogo from './cornor-removebg-preview.png';
import sponsored from './sponsore.png'
import bgimage from './bgImage.jpg';
import group_user from './group_users.png';
import sample_cover from './sample_cover.jpg';
import sample_profile from './sample_profile.jpg';
import profile_pic1 from './profile-pic-1.png';
import profile_pic2 from './profile-pic-2.jpg'; 
import profile_pic3 from './profile-pic-3.jpg';
import profile_pic4 from './profile-pic-4.jpg';
import profile_pic5 from './profile-pic-5.png';
import profile_pic6 from './profile-pic-6.jpg';
import profile_pic7 from './profile-pic-7.jpg';
import profile_pic8 from './profile-pic-8.jpg';
import profile_pic9 from './profile-pic-9.jpg';
import {Home,MessageCircle,Users,Search,UserIcon} from 'lucide-react';

export const assets={
    Logo:logo,
    Titlelogo:titlelogo,
    BgImage:bgimage,
    Group_User:group_user,
    Sponsored:sponsored
}

export const dummyUserData={
  "_id": "user_2zdFoZib5lNr614LgkONd8WG32",
  "email": "admin@example.com",
  "full_name": "Christhu raja",
  "username": "christhu17",
  "bio": "🌍 Dreamer | 📚 Learner | 🚀 Doer\r\nExploring life one step at a time.\r\n✨ Staying curious. Creating with purpose.",
  "profile_picture": sample_profile,
  "cover_photo": sample_cover,
  "location": "New York, NY",
  "followers": ["user_2", "user_3"],
  "following": ["user_2", "user_3"],
  "connections": ["user_2", "user_3"],
  "posts":[],
  "is_verified": true,
  "createdAt": "2025-07-09T09:26:59.231Z",
  "updatedAt": "2025-07-21T06:56:50.017Z",
}

const dummyUser2Data = {
  ...dummyUserData,
  _id: "user_2",
  username: "David",
  full_name: "Davidson",
  profile_picture:
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
};

const dummyUser3Data = {
  ...dummyUserData,
  _id: "user_3",
  username: "Roshini",
  full_name: "Perma Roshini",
  profile_picture:
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
};


export const menuItemsData = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/messages', label: 'Messages', Icon: MessageCircle },
  { to: '/connections', label: 'Connections', Icon: Users },
  { to: '/discover', label: 'Discover', Icon: Search },
  { to: '/profile', label: 'Profile', Icon: UserIcon },
];

export const dummyPostData = [
  {
    _id: "68833d466e4b42b685068860",
    user: dummyUserData,
    content:
      "📌 This isn't the story I wanted to tell… not yet. But if you're reading this, know that something interesting is in motion 🔄. The next post will make more sense 🧩.",
    media_url:[ "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5"],
    media_type: "image",
    likes_count:[],
    background_color: "#4f46e5",
    createdAt: "2025-07-25T08:16:06.958Z",
    updatedAt: "2025-07-25T08:16:06.958Z",
  },
  {
    _id: "68833d466e4b42b685068861",
    user: dummyUserData,
    content:
      "🚀 Building something exciting with MERN stack! Late nights, lots of bugs, but progress feels real 💻🔥.",
    media_url:[
    "https://images.unsplash.com/photo-1547658719-da2b51169166",
    "https://images.unsplash.com/photo-1517433456452-f9633a875f6f"
  ],
    media_type: "image",
    likes_count:[],
    background_color: "#16a34a",
    createdAt: "2025-07-26T10:30:15.120Z",
    updatedAt: "2025-07-26T10:30:15.120Z",
  },
  {
    _id: "68833d466e4b42b685068862",
    user: dummyUserData,
    content:
      "✨ Small steps every day lead to big results. Stay consistent, stay curious 🧠📈.",
    media_url:[ "https://images.unsplash.com/photo-1555066931-4365d14bab8c"],
    media_type: "image",
    likes_count:[],
    background_color: "#f59e0b",
    createdAt: "2025-07-27T06:45:50.500Z",
    updatedAt: "2025-07-27T06:45:50.500Z",
  },
  
  {
    _id: "68833d466e4b42b685068859",
    user: dummyUserData,
    content:
      "📌 This isn't the story I wanted to tell… not yet. But if you're reading this, know that something interesting is in motion 🔄. The next post will make more sense 🧩. #ComingSoon #InProgress #TrustTheProcess",
    media_url: [
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5"
    ],
    media_type: "image",
    likes_count:[],
    background_color: "#4f46e5",
    createdAt: "2025-07-25T08:16:06.958Z",
    updatedAt: "2025-07-25T08:16:06.958Z",
  },

  {
    _id: "68833d466e4b42b685068858",
    user: dummyUserData,
    content:
      "🚀 Late nights with the MERN stack. Bugs everywhere, coffee running low, but progress feels REAL 💻🔥 #MERN #DeveloperLife #CodingNight",
    media_url: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
      "https://images.unsplash.com/photo-1518770660439-4636190af475"
    ],
    media_type: "image",
    likes_count:[],
    background_color: "#16a34a",
    createdAt: "2025-07-26T10:30:15.120Z",
    updatedAt: "2025-07-26T10:30:15.120Z",
  },

  {
    _id: "68833d466e4b42b685068857",
    user: dummyUserData,
    content:
      "Some days are just about showing up and trying again 💭✨ #Mindset #Consistency #Growth",
    media_url: [],
    media_type: "text",
    likes_count:[],
    background_color: "#f59e0b",
    createdAt: "2025-07-26T18:42:10.220Z",
    updatedAt: "2025-07-26T18:42:10.220Z",
  },

  {
    _id: "68833d466e4b42b685068863",
    user: dummyUserData,
    content:
      "🧩 Dashboard UI coming together piece by piece. Clean code hits different 😌 #UIDesign #Frontend #React",
    media_url: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      "https://images.unsplash.com/photo-1547658719-da2b51169166",
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f"
    ],
    media_type: "image",
    likes_count:[],
    background_color: "#9333ea",
    createdAt: "2025-07-27T09:15:42.320Z",
    updatedAt: "2025-07-27T09:15:42.320Z",
  },

  {
    _id: "68833d466e4b42b685068864",
    user: dummyUserData,
    content:
      "Quiet progress is still progress 🌱 #NoRush #DailyWork #Focus",
    media_url: [],
    media_type: "text",
    likes_count:[],
    background_color: "#10b981",
    createdAt: "2025-07-27T14:08:55.780Z",
    updatedAt: "2025-07-27T14:08:55.780Z",
  },

  {
    _id: "68833d466e4b42b685068865",
    user: dummyUserData,
    content:
      "⚙️ Backend days be like… APIs, controllers, and debugging till it works 😤🔥 #NodeJS #MongoDB #BackendDev",
    media_url: [
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159"
    ],
    media_type: "image",
    likes_count:[],
    background_color: "#2563eb",
    createdAt: "2025-07-28T11:45:10.500Z",
    updatedAt: "2025-07-28T11:45:10.500Z",
  },

  {
    _id: "68833d466e4b42b685068866",
    user: dummyUserData,
    content:
      "Learning to enjoy the process, not just the results 🎯 #LearningCurve #DeveloperJourney #Patience",
    media_url: [],
    media_type: "text",
    likes_count:[],
    background_color: "#ef4444",
    createdAt: "2025-07-28T17:20:33.400Z",
    updatedAt: "2025-07-28T17:20:33.400Z",
  },
  {
    _id: "68833d466e4b42b685068867",
    user: dummyUserData,
    content:
      "📱 Mobile responsiveness check — because users deserve smooth UX everywhere 👀✨ #ResponsiveDesign #TailwindCSS #UX",
    media_url: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    ],
    media_type: "image",
    likes_count:[],
    background_color: "#0ea5e9",
    createdAt: "2025-07-29T09:55:12.100Z",
    updatedAt: "2025-07-29T09:55:12.100Z",
  },
  {
    _id: "68833d466e4b42b685068868",
    user: dummyUserData,
    content:
      "Not every win is visible. Some happen quietly in the code 🧠✨ #HiddenWins #CodeLife #SelfGrowth",
    media_url: [],
    media_type: "text",
    likes_count:[],
    background_color: "#8b5cf6",
    createdAt: "2025-07-29T16:40:05.600Z",
    updatedAt: "2025-07-29T16:40:05.600Z",
  },
  {
    _id: "68833d466e4b42b685068869",
    user: dummyUserData,
    content:
      "🔥 Small feature shipped today. Feels good to move forward 🚢 #ShipIt #BuildInPublic #Progress",
    media_url: [
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4"
    ],
    media_type: "image",
    likes_count:[],
    background_color: "#22c55e",
    createdAt: "2025-07-30T12:10:48.900Z",
    updatedAt: "2025-07-30T12:10:48.900Z",
  }
];


export const dummyStoriesData = [
  {
    _id: "68833d466e4b42b685068860",
    user: dummyUserData,
    content:
      "📌 This isn't the story I wanted to tell… not yet. But if you're reading this, know that something interesting is in motion 🔄. The next post will make more sense 🧩.",
    media_url: "",
    media_type: "text",
    background_color: "#4f46e5",
    createdAt: "2026-02-05T12:16:06.958Z",
    updatedAt: "2026-02-05T12:16:06.958Z",
  },
  {
    _id: "688340046e4b42b685068a73",
    user: dummyUserData,
    content: "",
    media_url:
      "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
    media_type: "image",
    background_color: "#4f46e5",
    createdAt: "2026-02-05T13:10:12.120Z",
    updatedAt: "2026-02-05T13:10:12.120Z",
  },
  {
    _id: "688340e46e4b42b685068b12",
    user: dummyUserData,
    content: "Late nights 🌙, big dreams 💭",
    media_url: "",
    media_type: "text",
    background_color: "#0f172a",
    createdAt: "2026-02-05T12:45:30.450Z",
    updatedAt: "2026-02-05T12:45:30.450Z",
  },
  {
    _id: "688341a26e4b42b685068c91",
    user: dummyUserData,
    content: "",
    media_url:
      "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
    media_type: "image",
    background_color: "#020617",
    createdAt: "2026-02-05T12:30:18.300Z",
    updatedAt: "2026-02-05T12:30:18.300Z",
  },
  {
  _id: "68833fe96e4b42b685068a5e",
  user: dummyUserData,
  content: "",
  media_url:
    "https://videos.pexels.com/video-files/14447442/14447442-hd_1080_1920_30fps.mp4",
  media_type: "video",
  background_color: "#4f46e5",
  createdAt: "2026-02-05T12:13:21.289Z",
  updatedAt: "2026-02-05T12:13:21.289Z",
  },
  {
  _id: "6883427a6e4b42b685068d45",
  user: dummyUserData,
  content: "",
  media_url:
    "https://videos.pexels.com/video-files/857195/857195-hd_1080_1920_30fps.mp4",
  media_type: "video",
  background_color: "#020617",
  createdAt: "2026-02-05T12:05:44.512Z",
  updatedAt: "2026-02-05T12:05:44.512Z",
  }
];

export const dummyRecentMessagesData = [
  {
    _id: "msg1",
    from_user_id:dummyUserData,
    lastMessage: "Hey! Did you check the new design?",
    createdAt: "2026-02-07T12:05:44.512Z",
    seen:true,
    unreadCount: 2,
  },
  {
    _id: "msg2",
    from_user_id:dummyUser2Data,
    lastMessage: "I’ll send the files tonight 👍",
    createdAt: "2026-02-07T13:05:44.512Z",
     seen:false,
    unreadCount: 0,
  },
  {
    _id: "msg3",
    from_user_id:dummyUser3Data,
    lastMessage: "Bro 😂 that bug is finally fixed",
    createdAt: "2026-02-07T14:05:44.512Z",
     seen:false,
    unreadCount: 1,
  },
];

export const dummyConnectionData = [
  {
    "_id": "user_2zdFoZib5lNr614LgkONd8WG32",
    "email": "christhu@example.com",
    "full_name": "suthan",
    "username": "sullan",
    "bio": "🌍 Dreamer | 📚 Learner | 🚀 Doer\r\nExploring life one step at a time.\r\n✨ Staying curious. Creating with purpose.",
    "profile_picture": profile_pic7,
    "cover_photo": sample_cover,
    "location": "New York, NY",
    "followers": ["user_2", "user_3"],
    "following": ["user_2", "user_3","user_2zdFoZib5lNr614LgkONd8WG33","user_2zdFoZib5lNr614LgkONd8WG34"],
    "connections": ["user_2", "user_3"],
    "posts":[],
    "is_verified": true,
    "createdAt": "2025-07-09T09:26:59.231Z",
    "updatedAt": "2025-07-21T06:56:50.017Z",
  },
  {
    "_id": "user_2zdFoZib5lNr614LgkONd8WG33",
    "email": "David@example.com",
    "full_name": "livingston",
    "username": "living",
    "bio": "Building things that live on the internet 🚀",
    "profile_picture": profile_pic8,
    "cover_photo": sample_cover,
    "location": "India, IND",
    "followers": ["user_2", "user_3"],
    "following": ["user_2", "user_3"],
    "connections": ["user_2", "user_3"],
    "posts":[],
    "is_verified": true,
    "createdAt": "2025-07-09T09:26:59.231Z",
    "updatedAt": "2025-07-21T06:56:50.017Z",
  },
  {
    "_id": "user_2zdFoZib5lNr614LgkONd8WG34",
    "email": "Rosh@example.com",
    "full_name": "jasmin",
    "username": "jas",
    "bio":"Soft light, loud dreams 🌙",
    "profile_picture": profile_pic9,
    "cover_photo": sample_cover,
    "location": "washington, USA",
    "followers": ["user_2", "user_3"],
    "following": ["user_2", "user_3"],
    "connections": ["user_2", "user_3"],
    "posts":[],
    "is_verified": true,
    "createdAt": "2025-07-09T09:26:59.231Z",
    "updatedAt": "2025-07-21T06:56:50.017Z",
  }
]

export const dummyFollowersData = [
  {
    _id: "user_101",
    username: "emma_johnson",
    full_name: "Emma Johnson",
    profile_picture: profile_pic4,
    bio: "MERN stack developer in progress\nCreating with curiosity ✨",
    is_verified: true,
  },
  {
    _id: "user_102",
    username: "alex_morgan",
    full_name: "Alex Morgan",
    profile_picture: profile_pic5,
    bio: "Learning. Building. Improving.",
    is_verified: false,
  },
  {
    _id: "user_103",
    username: "sophia_lee",
    full_name: "Sophia Lee",
    profile_picture: profile_pic6,
    bio: "Full-stack developer focused on MERN stack, clean UI, and scalable systems. Turning ideas into real-world products.",
    is_verified: true,
  },
];


export const dummyFollowingData = [
  {
    _id: "user_201",
    username: "robert_k",
    full_name: "Robert King",
    profile_picture: profile_pic1,
    bio: "Frontend by passion, backend by logic. Turning UI ideas into smooth experiences.",
    is_verified: false,
  },
  {
    _id: "user_202",
    username: "mia_clark",
    full_name: "Mia Clark",
    profile_picture: profile_pic2,
    bio: "Learning JavaScript deeply, one bug and one breakthrough at a time.",
    is_verified: true,
  },
  {
    _id: "user_203",
    username: "daniel_smith",
    full_name: "Daniel Smith",
    profile_picture: profile_pic3,
    bio: "Aspiring software engineer building projects and growing with consistency.",
    is_verified: false,
  },
];

export const dummyPendingConnectionData = [
  {
    _id: "user_301",
    username: "oliver_brown",
    full_name: "Oliver Brown",
    profile_picture: profile_pic2,
    bio: "Tech lover who enjoys learning, building, and meaningful conversations.",
    mutual_connections: 3,
    requested_at: "2025-01-15T10:30:00Z",
  },
  {
    _id: "user_302",
    username: "ava_wilson",
    full_name: "Ava Wilson",
    profile_picture: profile_pic5,
    bio: "Passionate about web technologies, teamwork, and continuous improvement.",
    mutual_connections: 1,
    requested_at: "2025-01-18T14:45:00Z",
  },
];


export const dummyMessageData=[
  {
    ...dummyUser2Data,
    to_user_id:dummyUser2Data._id,
    createdAt:"2025-07-09T09:26:59.231Z",
    text:"",
    media_url:"https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
    message_type:"image"
  },
  {
    ...dummyUser3Data,
    to_user_id:dummyUser3Data._id,
    createdAt:"2025-07-09T18:26:59.231Z",
    text:"love my sweatheart",
    message_type:"text"
  },
  {
    ...dummyUserData,
    to_user_id:dummyUserData._id,
    createdAt:"2025-07-09T12:26:59.231Z",
    text:"vanakam da mapla",
    media_url:"https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
    message_type:"image"
  },
]
