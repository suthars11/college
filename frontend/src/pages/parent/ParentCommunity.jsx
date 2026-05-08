import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Users,
  School,
  GraduationCap,
  BookOpen,
  Image as ImageIcon,
  Heart,
  MessageCircle,
  Share2,
  SendHorizontal,
  User,
  Megaphone,
  FileText,
  Download,
  BarChart2,
  Trophy,
  CalendarRange,
  Tag,
  CalendarDays,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FILTERS = ['all', 'photos', 'announcements', 'polls', 'events', 'achievements'];
const FALLBACK_IMAGE = 'https://placehold.co/600x400/e2e8f0/94a3b8?text=Image+Unavailable';

const initialPosts = [
  {
    id: 'p1',
    type: 'photo',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '2 hours ago',
    caption: 'Sports Day 2026 was incredible! Our students showed amazing spirit and sportsmanship throughout the day.',
    photos: 4,
    photoUrls: [
      { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600', alt: 'Students participating in sports day running event' },
      { src: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=600', alt: 'Athletes training on track during school sports' },
      { src: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600', alt: 'School football match action moment' },
      { src: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600', alt: 'Group sports activity on school field' }
    ],
    likes: 124,
    commentsCount: 18,
    liked: false,
    comments: [
      { id: 'c1', name: 'Amit Verma', text: 'Proud moment for all parents.', timeAgo: '1 hour ago', liked: false },
      { id: 'c2', name: 'Riya Mehta', text: 'Great event management by the school.', timeAgo: '45 mins ago', liked: true }
    ]
  },
  {
    id: 'p2',
    type: 'poll',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '3 hours ago',
    question: 'When are you available for the upcoming Parent Teacher Meeting?',
    options: [
      { id: 'o1', text: 'Saturday Morning (9AM - 12PM)', votes: 45 },
      { id: 'o2', text: 'Saturday Afternoon (2PM - 5PM)', votes: 28 },
      { id: 'o3', text: 'Sunday Morning (9AM - 12PM)', votes: 62 },
      { id: 'o4', text: 'Weekday Evening (5PM - 7PM)', votes: 33 }
    ],
    totalVotes: 168,
    endsIn: 'Ends in 3 days',
    userVote: null,
    likes: 78,
    commentsCount: 14,
    liked: false,
    comments: [
      { id: 'c3', name: 'Neha Sharma', text: 'Sunday works best for us.', timeAgo: '2 hours ago', liked: false }
    ]
  },
  {
    id: 'p3',
    type: 'announcement',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '5 hours ago',
    title: 'Annual Exam Schedule Released',
    content:
      "The annual examination schedule for all classes has been released. Please check the attached PDF for your child's exam timetable.",
    attachment: 'Annual_Exam_Schedule_2026.pdf',
    likes: 89,
    commentsCount: 12,
    liked: false,
    comments: [
      { id: 'c4', name: 'Anjali Roy', text: 'Thanks for sharing. Downloaded.', timeAgo: '4 hours ago', liked: false }
    ]
  },
  {
    id: 'p4',
    type: 'event',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '7 hours ago',
    eventName: 'Parent Teacher Meeting - Class 6 & 7',
    eventDate: 'Saturday, April 5, 2026, 9:00 AM - 1:00 PM',
    venue: 'School Main Hall',
    who: 'All Parents & Students',
    rsvpYes: 42,
    rsvpNo: 8,
    userRsvp: null,
    likes: 56,
    commentsCount: 7,
    liked: false,
    comments: [
      { id: 'c5', name: 'Karan S', text: 'Will attend. Looking forward.', timeAgo: '6 hours ago', liked: true }
    ]
  },
  {
    id: 'p5',
    type: 'photo',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '9 hours ago',
    caption: 'Science Exhibition 2026 - Our young scientists presented amazing projects.',
    photos: 2,
    photoUrls: [
      { src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600', alt: 'Students conducting science experiment in laboratory' },
      { src: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600', alt: 'Science exhibition model display by students' }
    ],
    likes: 98,
    commentsCount: 23,
    liked: false,
    comments: [
      { id: 'c6', name: 'Rohit Jain', text: 'Amazing effort by students.', timeAgo: '7 hours ago', liked: false }
    ]
  },
  {
    id: 'p6',
    type: 'achievement',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '12 hours ago',
    studentName: 'Aryan Sharma - Class 8B',
    achievement: 'Won First Place in State Level Science Olympiad 2026',
    competition: 'Maharashtra State Science Olympiad',
    likes: 203,
    commentsCount: 45,
    liked: false,
    comments: [
      { id: 'c7', name: 'Pooja Sharma', text: 'Congratulations to Aryan!', timeAgo: '11 hours ago', liked: false }
    ]
  },
  {
    id: 'p7',
    type: 'poll',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '1 day ago',
    question: 'Which event should we organize for Annual Day 2026?',
    options: [
      { id: 'o1', text: 'Cultural Dance Performance', votes: 78 },
      { id: 'o2', text: 'Science Exhibition', votes: 45 },
      { id: 'o3', text: 'Sports Tournament', votes: 92 },
      { id: 'o4', text: 'Art Exhibition', votes: 34 }
    ],
    totalVotes: 249,
    endsIn: 'Ends in 5 days',
    userVote: null,
    likes: 140,
    commentsCount: 26,
    liked: false,
    comments: [
      { id: 'c8', name: 'Deepa Nair', text: 'Sports tournament would be great.', timeAgo: '1 day ago', liked: false }
    ]
  },
  {
    id: 'p8',
    type: 'announcement',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '1 day ago',
    title: 'School Closed on March 31 - Holi',
    content:
      'School will remain closed on March 31, 2026 on account of Holi. Classes will resume on April 1, 2026.',
    attachment: null,
    likes: 145,
    commentsCount: 31,
    liked: false,
    comments: [
      { id: 'c9', name: 'Minal P', text: 'Noted. Thank you.', timeAgo: '20 hours ago', liked: false }
    ]
  },
  {
    id: 'p9',
    type: 'photo',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '2 days ago',
    caption: 'Republic Day celebration at Delhi Public School. Thank you to all parents who joined us!',
    photos: 1,
    photoUrls: [
      { src: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=600', alt: 'Republic Day celebration with national colors and students' }
    ],
    likes: 167,
    commentsCount: 28,
    liked: false,
    comments: [
      { id: 'c10', name: 'Sonia K', text: 'Great performance by all children.', timeAgo: '2 days ago', liked: false }
    ]
  },
  {
    id: 'p10',
    type: 'event',
    schoolName: 'Delhi Public School',
    authorRole: 'Admin',
    timeAgo: '2 days ago',
    eventName: 'Annual Day Celebration 2026',
    eventDate: 'Friday, April 25, 2026, 5:00 PM',
    venue: 'School Auditorium',
    who: 'All Parents & Students',
    rsvpYes: 186,
    rsvpNo: 12,
    userRsvp: null,
    likes: 234,
    commentsCount: 67,
    liked: false,
    comments: [
      { id: 'c11', name: 'Rajeev D', text: 'Excited for Annual Day.', timeAgo: '2 days ago', liked: false }
    ]
  }
];

const postTypeFromFilter = {
  photos: 'photo',
  announcements: 'announcement',
  polls: 'poll',
  events: 'event',
  achievements: 'achievement'
};

const formatFilterLabel = (filter) => {
  if (filter === 'all') return 'All';
  if (filter === 'photos') return 'Photos';
  if (filter === 'announcements') return 'Announcements';
  if (filter === 'polls') return 'Polls';
  if (filter === 'events') return 'Events';
  return 'Achievements';
};

function PhotoGrid({ count, images = [] }) {
  const photoCount = images.length || count;

  const renderImage = (image, fallbackAlt) => (
    <img
      src={image?.src || FALLBACK_IMAGE}
      alt={image?.alt || fallbackAlt}
      loading="lazy"
      className="w-full h-full object-cover"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = FALLBACK_IMAGE;
      }}
    />
  );

  if (photoCount <= 1) {
    return (
      <div className="bg-slate-100 h-64 rounded-2xl overflow-hidden">
        {renderImage(images[0], 'Community post image')}
      </div>
    );
  }

  if (photoCount === 2) {
    return (
      <div className="grid grid-cols-2 gap-3">
        {[0, 1].map((idx) => (
          <div key={idx} className="bg-slate-100 h-48 rounded-2xl overflow-hidden">
            {renderImage(images[idx], `Community photo ${idx + 1}`)}
          </div>
        ))}
      </div>
    );
  }

  if (photoCount === 3) {
    return (
      <div className="space-y-3">
        <div className="bg-slate-100 h-52 rounded-2xl overflow-hidden">
          {renderImage(images[0], 'Community featured photo')}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2].map((imgIdx, idx) => (
            <div key={idx} className="bg-slate-100 h-40 rounded-2xl overflow-hidden">
              {renderImage(images[imgIdx], `Community photo ${imgIdx + 1}`)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {[0, 1, 2, 3].map((idx) => {
        const isLast = idx === 3 && photoCount > 4;
        return (
          <div key={idx} className="relative bg-slate-100 h-40 rounded-2xl overflow-hidden">
            {renderImage(images[idx], `Community photo ${idx + 1}`)}
            {isLast && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-black text-2xl">+{photoCount - 3}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SchoolAvatar() {
  return (
    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-black">
      DPS
    </div>
  );
}

function PostHeader({ post }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <SchoolAvatar />
      <div>
        <div className="flex items-center gap-2">
          <p className="font-black text-slate-800">{post.schoolName}</p>
          <span className="bg-blue-50 text-blue-600 text-[10px] font-black rounded-full px-2 py-0.5">{post.authorRole}</span>
        </div>
      </div>
      <p className="text-xs text-slate-400 ml-auto">{post.timeAgo}</p>
    </div>
  );
}

export default function ParentCommunity() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [posts, setPosts] = useState(initialPosts);
  const [expandedComments, setExpandedComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [toast, setToast] = useState(null);

  const pollRefs = useRef({});

  useEffect(() => {
    // TODO: fetch from /api/parent/community/feed?school_id=&page= on page load
  }, []);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredPosts = useMemo(() => {
    if (activeFilter === 'all') return posts;
    return posts.filter((post) => post.type === postTypeFromFilter[activeFilter]);
  }, [activeFilter, posts]);

  const activePollPosts = useMemo(() => posts.filter((post) => post.type === 'poll').slice(0, 2), [posts]);

  const upcomingEvents = useMemo(() => {
    return posts
      .filter((post) => post.type === 'event')
      .slice(0, 3)
      .map((post, idx) => ({
        id: post.id,
        title: post.eventName,
        date: idx === 0 ? 'Apr 5' : idx === 1 ? 'Apr 12' : 'Apr 25',
        color: idx === 0 ? 'bg-emerald-500' : idx === 1 ? 'bg-blue-500' : 'bg-amber-500'
      }));
  }, [posts]);

  const popularPosts = useMemo(() => {
    return [...posts].sort((a, b) => b.likes - a.likes).slice(0, 3);
  }, [posts]);

  const toggleLike = (postId) => {
    // TODO: POST /api/parent/community/posts/:id/like?school_id= on like toggle
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const liked = !post.liked;
        const nextLikes = liked ? post.likes + 1 : Math.max(0, post.likes - 1);
        return { ...post, liked, likes: nextLikes };
      })
    );
  };

  const toggleCommentSection = (postId) => {
    setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleCommentLike = (postId, commentId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((comment) =>
            comment.id === commentId ? { ...comment, liked: !comment.liked } : comment
          )
        };
      })
    );
  };

  const submitComment = (postId) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;

    // TODO: POST /api/parent/community/posts/:id/comment?school_id= on comment submit
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;

        const newComment = {
          id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: 'You',
          text,
          timeAgo: 'Just now',
          liked: false
        };

        return {
          ...post,
          comments: [newComment, ...post.comments],
          commentsCount: post.commentsCount + 1
        };
      })
    );

    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!');
    } catch {
      showToast('Link copied to clipboard!');
    }
  };

  const handlePollVote = (postId, optionId) => {
    // TODO: POST /api/parent/community/polls/:id/vote?school_id= on poll vote
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || post.type !== 'poll' || post.userVote) return post;
        return { ...post, userVote: optionId };
      })
    );
  };

  const handleRsvp = (postId, value) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || post.type !== 'event') return post;
        if (post.userRsvp === value) return post;

        let rsvpYes = post.rsvpYes;
        let rsvpNo = post.rsvpNo;

        if (post.userRsvp === 'yes') rsvpYes -= 1;
        if (post.userRsvp === 'no') rsvpNo -= 1;

        if (value === 'yes') rsvpYes += 1;
        if (value === 'no') rsvpNo += 1;

        return { ...post, userRsvp: value, rsvpYes, rsvpNo };
      })
    );
  };

  const renderPostBody = (post) => {
    if (post.type === 'photo') {
      return (
        <>
          <p className="text-slate-700 text-sm leading-relaxed mb-4">{post.caption}</p>
          <PhotoGrid count={post.photos} images={post.photoUrls} />
        </>
      );
    }

    if (post.type === 'announcement') {
      return (
        <div className="border-l-4 border-blue-600 pl-4">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone className="w-5 h-5 text-blue-600" />
            <span className="bg-blue-50 text-blue-600 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest">Announcement</span>
          </div>
          <h3 className="font-black text-slate-800 text-lg mb-2">{post.title}</h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">{post.content}</p>
          {post.attachment && (
            <div className="bg-blue-50 rounded-2xl p-4 flex items-center gap-3 justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-bold text-slate-700">{post.attachment}</span>
              </div>
              <button className="text-xs font-bold text-blue-600 flex items-center gap-1">
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          )}
        </div>
      );
    }

    if (post.type === 'poll') {
      const winnerVotes = Math.max(...post.options.map((opt) => opt.votes));

      return (
        <>
          <div className="flex items-center gap-2 mb-3">
            <BarChart2 className="w-5 h-5 text-purple-600" />
            <span className="bg-purple-50 text-purple-600 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest">Poll</span>
          </div>

          <h3 className="font-black text-slate-800 text-lg mb-4">{post.question}</h3>

          <div className="space-y-3">
            {post.options.map((option) => {
              const percent = Math.round((option.votes / post.totalVotes) * 100);
              const selected = post.userVote === option.id;
              const voted = !!post.userVote;
              const winner = option.votes === winnerVotes;

              return (
                <button
                  key={option.id}
                  disabled={voted}
                  onClick={() => handlePollVote(post.id, option.id)}
                  className={`w-full text-left rounded-2xl border p-4 transition-all ${
                    selected ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                  } ${voted ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 ${selected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'} flex items-center justify-center`}>
                      {selected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <p className="font-bold text-slate-700">{option.text}</p>
                    {winner && voted && <Trophy className="w-4 h-4 text-amber-500 ml-auto" />}
                  </div>

                  {voted && (
                    <div className="mt-3">
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${selected ? 'bg-blue-600' : 'bg-slate-300'}`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <p className="text-xs text-slate-400 font-bold text-right mt-1">{option.votes} votes • {percent}%</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-xs text-slate-400">{post.totalVotes} total votes</span>
            <div className="flex items-center gap-3">
              <span className="text-xs text-amber-600 font-bold">{post.endsIn}</span>
              {post.userVote && <span className="text-xs text-emerald-600 font-bold">You have voted</span>}
            </div>
          </div>
        </>
      );
    }

    if (post.type === 'event') {
      return (
        <>
          <div className="flex items-center gap-2 mb-3">
            <CalendarRange className="w-5 h-5 text-emerald-600" />
            <span className="bg-emerald-50 text-emerald-600 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest">Event</span>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
            <h3 className="font-black text-emerald-800 text-xl mb-3">{post.eventName}</h3>
            <p className="text-emerald-700 font-bold text-sm mb-2 flex items-center gap-2">
              <CalendarDays className="w-4 h-4" /> {post.eventDate}
            </p>
            <p className="text-emerald-600 text-sm mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {post.venue}
            </p>
            <p className="text-emerald-600 text-sm">Who: {post.who}</p>
          </div>

          <div className="mt-4">
            <p className="font-bold text-slate-700 text-sm mb-3">Will you attend?</p>
            <div className="flex gap-3">
              <button
                onClick={() => handleRsvp(post.id, 'yes')}
                className={`px-4 py-2 rounded-2xl border-2 font-bold text-sm transition-all ${
                  post.userRsvp === 'yes'
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-emerald-600 text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                Yes, I'll Attend
              </button>
              <button
                onClick={() => handleRsvp(post.id, 'no')}
                className={`px-4 py-2 rounded-2xl border-2 font-bold text-sm transition-all ${
                  post.userRsvp === 'no'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'border-rose-600 text-rose-600 hover:bg-rose-50'
                }`}
              >
                Cannot Attend
              </button>
            </div>
            <p className="text-slate-400 text-xs mt-2">{post.rsvpYes} attending · {post.rsvpNo} not attending</p>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="flex items-center gap-2 mb-3">
          <Trophy className="w-5 h-5 text-amber-600" />
          <span className="bg-amber-50 text-amber-600 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest">Achievement</span>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-100 text-center">
          <p className="text-4xl mb-2">🏆</p>
          <p className="font-black text-slate-800">{post.studentName}</p>
          <p className="text-slate-600 text-sm mt-2">{post.achievement}</p>
          <p className="text-amber-600 font-bold text-sm mt-2">{post.competition}</p>
        </div>
      </>
    );
  };

  return (
    <div className="max-w-7xl mx-auto pb-10 font-sans">
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="bg-blue-600 p-4 rounded-2xl ring-4 ring-blue-100 shadow-lg shadow-blue-200">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800">School Community</h1>
              <p className="text-slate-400 mt-2">Stay connected with school updates, photos and polls</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full border border-slate-200">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Live Feed</span>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <aside className="w-64 shrink-0 hidden xl:block space-y-6">
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">DPS</div>
              <div>
                <p className="font-black text-slate-800">Delhi Public School</p>
                <p className="text-slate-400 text-xs">Est. 1998</p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-slate-400" /> 1,240 Students</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-slate-400" /> 68 Teachers</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-slate-400" /> 42 Classes</span>
              </div>
            </div>

            <div className="mt-4">
              <span className="inline-flex rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700">
                You are following this school
              </span>
            </div>
          </div>

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
            <h3 className="font-black text-slate-800 mb-4">Quick Links</h3>
            <div className="space-y-3 text-sm">
              <button onClick={() => navigate('/parent/notices')} className="block text-blue-600 font-bold hover:underline">Latest Notices</button>
              <button onClick={() => navigate('/parent/meetings')} className="block text-blue-600 font-bold hover:underline">Upcoming Events</button>
              <button onClick={() => navigate('/parent/fee-status')} className="block text-blue-600 font-bold hover:underline">Fee Reminder</button>
              <button onClick={() => navigate('/parent/results')} className="block text-blue-600 font-bold hover:underline">My Child's Results</button>
            </div>
          </div>
        </aside>

        <section className="flex-1 min-w-0">
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-400 border border-slate-100 hover:text-slate-600'
                  }`}
                >
                  {formatFilterLabel(filter)}
                </button>
              );
            })}
          </div>

          <div className="space-y-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                ref={(el) => {
                  if (post.type === 'poll') pollRefs.current[post.id] = el;
                }}
                className="rounded-[2rem] border border-slate-100 shadow-sm p-6 bg-white"
              >
                <PostHeader post={post} />

                {renderPostBody(post)}

                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-50">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-rose-500 transition-all"
                  >
                    <Heart className={`w-5 h-5 transition-all ${post.liked ? 'text-rose-500 fill-rose-500' : 'text-slate-400'}`} />
                    <span>{post.likes} Likes</span>
                  </button>

                  <button
                    onClick={() => toggleCommentSection(post.id)}
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-all"
                  >
                    <MessageCircle className="w-5 h-5 text-slate-400" />
                    <span>{post.commentsCount} Comments</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-all"
                  >
                    <Share2 className="w-5 h-5 text-slate-400" />
                    <span>Share</span>
                  </button>
                </div>

                {expandedComments[post.id] && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="space-y-4 mb-4">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                            <User className="w-4 h-4 text-slate-400" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-bold text-sm text-slate-700">{comment.name}</p>
                              <button
                                onClick={() => toggleCommentLike(post.id, comment.id)}
                                className="text-slate-400 hover:text-rose-500 transition-all"
                              >
                                <Heart className={`w-4 h-4 ${comment.liked ? 'text-rose-500 fill-rose-500' : ''}`} />
                              </button>
                            </div>
                            <p className="text-sm text-slate-500">{comment.text}</p>
                            <p className="text-[10px] text-slate-300 mt-1">{comment.timeAgo}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3 items-center">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                        <User className="w-4 h-4 text-slate-400" />
                      </div>
                      <input
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') submitComment(post.id);
                        }}
                        placeholder="Write a comment..."
                        className="rounded-2xl border border-slate-200 px-4 py-2 text-sm flex-1 focus:border-blue-400 outline-none"
                      />
                      <button
                        onClick={() => submitComment(post.id)}
                        className="bg-blue-600 rounded-xl p-2 hover:bg-blue-700 transition-all"
                      >
                        <SendHorizontal className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <aside className="w-72 shrink-0 hidden md:block xl:block space-y-6">
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
            <h3 className="font-black text-slate-800 mb-4">Active Polls</h3>
            <div className="space-y-3">
              {activePollPosts.map((poll) => (
                <button
                  key={poll.id}
                  onClick={() => pollRefs.current[poll.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                  className="w-full text-left rounded-2xl border border-slate-100 p-3 hover:border-blue-200 hover:bg-blue-50 transition-all"
                >
                  <p className="text-sm font-bold text-slate-700 line-clamp-2">{poll.question}</p>
                  <p className="text-xs text-slate-400 mt-1">{poll.totalVotes} votes</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
            <h3 className="font-black text-slate-800 mb-4">This Week</h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${event.color}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-700 truncate">{event.title}</p>
                    <p className="text-xs text-slate-400">{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all p-6">
            <h3 className="font-black text-slate-800 mb-4">Popular Posts</h3>
            <div className="space-y-3">
              {popularPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                    <ImageIcon className="w-5 h-5 text-slate-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-700 truncate">
                      {post.type === 'announcement' ? post.title : post.type === 'event' ? post.eventName : post.type === 'poll' ? 'Poll post' : 'Community post'}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <Heart className="w-3 h-3" /> {post.likes}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-6 py-4 rounded-2xl shadow-2xl z-40 animate-in fade-in slide-in-from-bottom-4 duration-300 max-w-sm">
          <p className="font-semibold">{toast}</p>
        </div>
      )}
    </div>
  );
}
