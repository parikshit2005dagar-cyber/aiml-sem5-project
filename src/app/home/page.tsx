"use client";

import {
  Bell,
  Bookmark,
  CalendarDays,
  ChevronDown,
  Heart,
  Home,
  MessageCircle,
  MoreHorizontal,
  Search,
  Share2,
  Trophy,
  UserRound,
  Users,
  Video,
} from "lucide-react";

const posts = [
  {
    name: "Arjun Mehta",
    role: "Football Player",
    time: "2h",
    avatar: "A",
    text: "Back on the pitch after months of training. Feeling sharper than ever.",
    sport: "Football",
    likes: 128,
    comments: 14,
  },
  {
    name: "Rohan Sharma",
    role: "Cricket Coach",
    time: "5h",
    avatar: "R",
    text: "Looking for talented U-19 cricket players in Delhi NCR for upcoming trials.",
    sport: "Cricket",
    likes: 86,
    comments: 21,
  },
];

const suggestions = [
  {
    name: "Kabir Singh",
    role: "Football Scout",
    avatar: "K",
  },
  {
    name: "Ananya Rao",
    role: "Sports Nutritionist",
    avatar: "A",
  },
  {
    name: "Dev Malhotra",
    role: "Cricket Player",
    avatar: "D",
  },
];

export default function HomePage() {
  return (
    <main className="home-page">

      {/* NAVBAR */}
      <header className="top-navbar">

        <div className="nav-left">

          <div className="brand-mark">G</div>

          <div className="brand-name">
            GROUND UP
          </div>

          <div className="search-box">
            <Search size={18} />

            <input
              placeholder="Search players, teams, coaches..."
            />
          </div>

        </div>

        <nav className="main-nav">

          <button className="nav-item active">
            <Home size={20} />
            <span>Home</span>
          </button>

          <button className="nav-item">
            <Users size={20} />
            <span>Network</span>
          </button>

          <button className="nav-item">
            <CalendarDays size={20} />
            <span>Events</span>
          </button>

          <button className="nav-item">
            <MessageCircle size={20} />
            <span>Messages</span>
          </button>

          <button className="nav-item">
            <Bell size={20} />
            <span>Notifications</span>
          </button>

        </nav>

        <button className="mode-switch">
          <span>Professional</span>
          <ChevronDown size={16} />
        </button>

      </header>


      {/* MAIN */}
      <div className="home-layout">

        {/* LEFT SIDEBAR */}
        <aside className="left-sidebar">

          <div className="profile-mini-card">

            <div className="profile-cover" />

            <div className="profile-mini-content">

              <div className="profile-avatar">
                P
              </div>

              <h3>
                Parikshit Dagar
              </h3>

              <p>
                Football Player · CSE
              </p>

              <div className="profile-stats">

                <div>
                  <strong>24</strong>
                  <span>Connections</span>
                </div>

                <div>
                  <strong>8</strong>
                  <span>Posts</span>
                </div>

              </div>

            </div>

          </div>


          <div className="sidebar-menu">

            <button>
              <UserRound size={19} />
              My Profile
            </button>

            <button>
              <Users size={19} />
              My Network
            </button>

            <button>
              <Bookmark size={19} />
              Saved Posts
            </button>

            <button>
              <Trophy size={19} />
              My Sports
            </button>

          </div>

        </aside>


        {/* CENTER FEED */}
        <section className="feed">

          {/* CREATE POST */}
          <div className="create-post">

            <div className="create-post-top">

              <div className="profile-avatar small">
                P
              </div>

              <button className="post-input">
                Share something with the sports community...
              </button>

            </div>


            <div className="post-actions">

              <button>
                <Video size={19} />
                Video
              </button>

              <button>
                <Trophy size={19} />
                Achievement
              </button>

              <button>
                <CalendarDays size={19} />
                Event
              </button>

              <button className="post-button">
                Post
              </button>

            </div>

          </div>


          {/* FILTER */}
          <div className="feed-filter">

            <span>
              For you
            </span>

            <button>
              All Sports
              <ChevronDown size={15} />
            </button>

          </div>


          {/* POSTS */}
          {posts.map((post) => (

            <article
              className="post-card"
              key={post.name}
            >

              <div className="post-header">

                <div className="profile-avatar">
                  {post.avatar}
                </div>

                <div className="post-user">

                  <strong>
                    {post.name}
                  </strong>

                  <span>
                    {post.role}
                  </span>

                  <small>
                    {post.time} · {post.sport}
                  </small>

                </div>

                <button className="more-button">
                  <MoreHorizontal size={20} />
                </button>

              </div>


              <p className="post-text">
                {post.text}
              </p>


              <div className="post-image-placeholder">

                <Trophy size={38} />

                <span>
                  {post.sport}
                </span>

              </div>


              <div className="post-stats">

                <span>
                  ♥ {post.likes}
                </span>

                <span>
                  {post.comments} comments
                </span>

              </div>


              <div className="post-buttons">

                <button>
                  <Heart size={19} />
                  Like
                </button>

                <button>
                  <MessageCircle size={19} />
                  Comment
                </button>

                <button>
                  <Share2 size={19} />
                  Share
                </button>

              </div>

            </article>

          ))}

        </section>


        {/* RIGHT SIDEBAR */}
        <aside className="right-sidebar">


          {/* PEOPLE */}
          <div className="discover-card">

            <div className="card-heading">

              <h3>
                People you may know
              </h3>

              <button>
                See all
              </button>

            </div>


            {suggestions.map((person) => (

              <div
                className="suggestion"
                key={person.name}
              >

                <div className="profile-avatar">
                  {person.avatar}
                </div>

                <div className="suggestion-info">

                  <strong>
                    {person.name}
                  </strong>

                  <span>
                    {person.role}
                  </span>

                </div>

                <button className="connect-button">
                  Connect
                </button>

              </div>

            ))}

          </div>


          {/* OPPORTUNITIES */}
          <div className="discover-card">

            <div className="card-heading">

              <h3>
                Upcoming opportunities
              </h3>

            </div>


            <div className="opportunity">

              <div className="opportunity-icon">
                <Trophy size={20} />
              </div>

              <div>

                <strong>
                  Football Trials
                </strong>

                <span>
                  Delhi NCR · U-21
                </span>

              </div>

            </div>


            <div className="opportunity">

              <div className="opportunity-icon">
                <CalendarDays size={20} />
              </div>

              <div>

                <strong>
                  Open Cricket Tournament
                </strong>

                <span>
                  Noida · 12 Teams
                </span>

              </div>

            </div>

          </div>

        </aside>

      </div>

    </main>
  );
}