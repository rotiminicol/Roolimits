import React, { useState } from 'react';
import { StickyHeader } from '../components/StickyHeader';
import { Footer } from '../components/Footer';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/siteData';

function ViewsIcon() {
  return (
    <svg width="16" height="11" viewBox="0 0 18 12" fill="none" aria-hidden="true">
      <path
        d="M9 1C4.6 1 1.4 4.8 1 6c.4 1.2 3.6 5 8 5s7.6-3.8 8-5c-.4-1.2-3.6-5-8-5Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="9" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function CommentsIcon() {
  return (
    <svg width="14" height="13" viewBox="0 0 16 15" fill="none" aria-hidden="true">
      <path
        d="M1.5 2h13v8.5h-7L4 13.5v-3H1.5V2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg width="15" height="14" viewBox="0 0 16 15" fill="none" aria-hidden="true">
      <path
        d="M8 13.5S1.5 9.3 1.5 4.9C1.5 2.9 3 1.5 4.9 1.5c1.2 0 2.3.6 3.1 1.7.8-1.1 1.9-1.7 3.1-1.7 1.9 0 3.4 1.4 3.4 3.4C14.5 9.3 8 13.5 8 13.5Z"
        stroke="#E8503A"
        fill={filled ? '#E8503A' : 'none'}
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MoreActionsIcon() {
  return (
    <svg width="4" height="16" viewBox="0 0 4 16" fill="currentColor" aria-hidden="true">
      <circle cx="2" cy="2" r="1.4" />
      <circle cx="2" cy="8" r="1.4" />
      <circle cx="2" cy="14" r="1.4" />
    </svg>
  );
}

export function BlogPage({
  navigate,
  categorySlug = 'all',
  cartCount,
  onOpenCart,
}) {
  const [likedSlugs, setLikedSlugs] = useState([]);
  const [openMenuSlug, setOpenMenuSlug] = useState(null);
  const [copiedSlug, setCopiedSlug] = useState(null);

  const activeCategory =
    BLOG_CATEGORIES.find((cat) => cat.slug === categorySlug) || BLOG_CATEGORIES[0];

  const posts =
    activeCategory.slug === 'creative-business'
      ? BLOG_POSTS.filter((post) => post.category === 'creative-business')
      : BLOG_POSTS;

  const toggleLike = (slug) => {
    setLikedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleShare = (slug) => {
    const shareUrl = `${window.location.origin}/post/${slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedSlug(slug);
    setTimeout(() => {
      setCopiedSlug(null);
      setOpenMenuSlug(null);
    }, 1200);
  };

  return (
    <div className="blog-page">
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/blog"
        showMobileMenu
      />

      <main className="blog-main">
        <div className="blog-container">
          <nav className="blog-subnav" aria-label="Blog">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = category.slug === activeCategory.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  className={`blog-subnav__link ${isActive ? 'is-active' : ''}`}
                  onClick={() => navigate(category.path)}
                >
                  {category.label}
                </button>
              );
            })}
          </nav>

          <h1 className="blog-heading">{activeCategory.label}</h1>

          {posts.length === 0 ? (
            <section className="blog-empty" aria-label="Empty category">
              <h2 className="blog-empty__title">Posts Coming Soon</h2>
              <p className="blog-empty__subtitle">
                Explore other categories in this blog or check back later.
              </p>
            </section>
          ) : (
            <section className="blog-grid" aria-label="Blog feed">
              {posts.map((post) => {
                const isLiked = likedSlugs.includes(post.slug);
                const likeCount = post.likes + (isLiked ? 1 : 0);
                const isMenuOpen = openMenuSlug === post.slug;
                return (
                  <article key={post.slug} className="blog-card">
                    <button
                      type="button"
                      className="blog-card__media"
                      onClick={() => navigate(`/post/${post.slug}`)}
                      aria-label={post.title}
                    >
                      <img src={post.image} alt={post.title} loading="lazy" />
                      {post.mediaType === 'video' && (
                        <span className="blog-card__play" aria-hidden="true">
                          <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                            <path d="M1 1l10 6-10 6V1z" />
                          </svg>
                        </span>
                      )}
                      {post.mediaType === 'carousel' && (
                        <span className="blog-card__carousel-next" aria-hidden="true">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path
                              d="M5 12h14m-6-6 6 6-6 6"
                              stroke="#FFFFFF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </button>

                    <div className="blog-card__body">
                      <div className="blog-card__header">
                        <div className="blog-card__author-wrap">
                          <img
                            src={post.authorAvatar}
                            alt={`Writer: ${post.author}`}
                            className="blog-card__avatar"
                          />
                          <div className="blog-card__meta">
                            <span className="blog-card__author">{post.author}</span>
                            <span className="blog-card__date-line">
                              {post.date} &middot; {post.readTime}
                            </span>
                          </div>
                        </div>

                        <div className="blog-card__more">
                          <button
                            type="button"
                            className="blog-card__more-btn"
                            aria-label="More actions"
                            aria-expanded={isMenuOpen}
                            onClick={() =>
                              setOpenMenuSlug(isMenuOpen ? null : post.slug)
                            }
                          >
                            <MoreActionsIcon />
                          </button>
                          {isMenuOpen && (
                            <div className="blog-card__menu" role="menu">
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => handleShare(post.slug)}
                              >
                                {copiedSlug === post.slug ? 'Link Copied' : 'Share Post'}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        className="blog-card__title-btn"
                        onClick={() => navigate(`/post/${post.slug}`)}
                      >
                        <h2 className="blog-card__title">{post.title}</h2>
                      </button>

                      <button
                        type="button"
                        className="blog-card__excerpt-btn"
                        onClick={() => navigate(`/post/${post.slug}`)}
                      >
                        <p className="blog-card__excerpt">{post.excerpt}</p>
                      </button>

                      <div className="blog-card__footer">
                        <div className="blog-card__stats">
                          <span className="blog-card__stat" aria-label={`${post.views} views`}>
                            <ViewsIcon />
                            <span>{post.views}</span>
                          </span>
                          <span
                            className="blog-card__stat"
                            aria-label={`${post.comments} comments`}
                          >
                            <CommentsIcon />
                            <span>{post.comments}</span>
                          </span>
                        </div>

                        <button
                          type="button"
                          className="blog-card__like"
                          aria-label="Like post"
                          aria-pressed={isLiked}
                          onClick={() => toggleLike(post.slug)}
                        >
                          {likeCount > 0 && <span>{likeCount}</span>}
                          <HeartIcon filled={isLiked} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </div>
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

export function BlogPostPage({ navigate, slug, cartCount, onOpenCart }) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const post =
    BLOG_POSTS.find(
      (item) => item.slug === slug || decodeURIComponent(item.slug) === decodeURIComponent(slug)
    ) || BLOG_POSTS[0];

  const recentPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const likeCount = post.likes + (liked ? 1 : 0);

  return (
    <div className="blog-page">
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/blog"
        showMobileMenu
      />

      <main className="blog-main">
        <div className="blog-container">
          <nav className="blog-subnav" aria-label="Blog">
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                className="blog-subnav__link"
                onClick={() => navigate(category.path)}
              >
                {category.label}
              </button>
            ))}
          </nav>

          <article className="blog-post">
            <header className="blog-post__header">
              <div className="blog-post__meta-row">
                <div className="blog-card__author-wrap">
                  <img
                    src={post.authorAvatar}
                    alt={`Writer: ${post.author}`}
                    className="blog-card__avatar"
                  />
                  <div className="blog-post__author-meta">
                    <span>{post.author}</span>
                    <span>&middot;</span>
                    <span>{post.date}</span>
                    <span>&middot;</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <button
                  type="button"
                  className="blog-post__share"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(window.location.href).catch(() => {});
                    }
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  }}
                >
                  {copied ? 'Link Copied' : 'Share Post'}
                </button>
              </div>

              <h1 className="blog-post__title">{post.title}</h1>
            </header>

            <div className="blog-post__cover">
              <img src={post.image} alt={post.title} />
            </div>

            <div className="blog-post__content">
              {post.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <footer className="blog-post__footer">
              <div className="blog-card__stats">
                <span className="blog-card__stat">
                  <ViewsIcon />
                  <span>{post.views} views</span>
                </span>
                <span className="blog-card__stat">
                  <CommentsIcon />
                  <span>{post.comments} comments</span>
                </span>
              </div>

              <button
                type="button"
                className="blog-card__like"
                aria-label="Like post"
                aria-pressed={liked}
                onClick={() => setLiked((prev) => !prev)}
              >
                {likeCount > 0 && <span>{likeCount}</span>}
                <HeartIcon filled={liked} />
              </button>
            </footer>
          </article>

          <section className="blog-recent" aria-label="Recent Posts">
            <div className="blog-recent__head">
              <h2>Recent Posts</h2>
              <button type="button" onClick={() => navigate('/blog')}>
                See All
              </button>
            </div>
            <div className="blog-recent__grid">
              {recentPosts.map((item) => (
                <article key={item.slug} className="blog-card blog-card--compact">
                  <button
                    type="button"
                    className="blog-card__media"
                    onClick={() => navigate(`/post/${item.slug}`)}
                  >
                    <img src={item.image} alt={item.title} loading="lazy" />
                  </button>
                  <div className="blog-card__body">
                    <button
                      type="button"
                      className="blog-card__title-btn"
                      onClick={() => navigate(`/post/${item.slug}`)}
                    >
                      <h3 className="blog-card__title">{item.title}</h3>
                    </button>
                    <div className="blog-card__footer">
                      <div className="blog-card__stats">
                        <span className="blog-card__stat">
                          <ViewsIcon />
                          <span>{item.views}</span>
                        </span>
                        <span className="blog-card__stat">
                          <CommentsIcon />
                          <span>{item.comments}</span>
                        </span>
                      </div>
                      <span className="blog-card__like">
                        {item.likes > 0 && <span>{item.likes}</span>}
                        <HeartIcon filled={false} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}
