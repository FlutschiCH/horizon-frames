import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const HomePage = () => {
  const latestPost = {
    id: '1',
    title: 'Capturing the Essence of the Andes',
    excerpt: 'A journey through the breathtaking landscapes and vibrant cultures of the Andean region, showcasing stunning high-altitude photography.',
    imageUrl: 'https://via.placeholder.com/1200x600/09090b/fafafa?text=Andes_Hero_Image',
    link: '/post/1',
    category: 'Adventure',
    date: 'October 26, 2023',
  };

  const recentPosts = [
    {
      id: '2',
      title: 'Sunrise over Santorini',
      excerpt: 'The iconic white-washed villages bathed in the golden light of dawn.',
      imageUrl: 'https://via.placeholder.com/400x250/09090b/fafafa?text=Santorini',
      link: '/post/2',
    },
    {
      id: '3',
      title: 'Exploring Ancient Petra',
      excerpt: 'Unveiling the rose-red city carved into the desert cliffs.',
      imageUrl: 'https://via.placeholder.com/400x250/09090b/fafafa?text=Petra',
      link: '/post/3',
    },
    {
      id: '4',
      title: 'Wildlife of the Serengeti',
      excerpt: 'An intimate look at the majestic animals roaming the vast plains.',
      imageUrl: 'https://via.placeholder.com/400x250/09090b/fafafa?text=Serengeti',
      link: '/post/4',
    },
  ];

  const categories = ['Adventure', 'Nature', 'Culture', 'Cityscapes', 'Portraits'];
  const popularPosts = [
    { title: 'The Art of Golden Hour Photography', link: '/post/5' },
    { title: 'Travel Essentials for Photographers', link: '/post/6' },
    { title: 'Post-Processing Secrets Revealed', link: '/post/7' },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Hero Section */}
      <section className="mb-12 glass rounded-3xl p-8 border border-zinc-800 shadow-2xl">
        <Link to={latestPost.link}>
          <img src={latestPost.imageUrl} alt={latestPost.title} className="w-full h-96 object-cover rounded-2xl mb-6" />
          <h2 className="text-5xl tracking-tighter font-bold text-zinc-100 mb-4">{latestPost.title}</h2>
          <p className="text-zinc-300 text-lg mb-4">{latestPost.excerpt}</p>
          <span className="text-zinc-400 text-sm">{latestPost.category} | {latestPost.date}</span>
          <Button className="mt-6 bg-zinc-100 text-zinc-950 hover:bg-zinc-200 tracking-tighter font-bold rounded-full">Read More</Button>
        </Link>
      </section>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Recent Posts Grid */}
        <main className="lg:w-3/4">
          <h3 className="text-3xl tracking-tighter font-bold text-zinc-100 mb-6">Recent Posts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recentPosts.map((post) => (
              <div key={post.id} className="glass rounded-3xl p-6 border border-zinc-800 shadow-xl">
                <Link to={post.link}>
                  <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover rounded-2xl mb-4" />
                  <h4 className="text-xl tracking-tighter font-bold text-zinc-100 mb-2">{post.title}</h4>
                  <p className="text-zinc-300 text-sm">{post.excerpt}</p>
                  <Button className="mt-4 bg-zinc-100 text-zinc-950 hover:bg-zinc-200 tracking-tighter font-bold rounded-full text-xs">View Post</Button>
                </Link>
              </div>
            ))}
          </div>
        </main>

        {/* Sidebar */}
        <aside className="lg:w-1/4">
          <div className="glass rounded-3xl p-6 border border-zinc-800 shadow-xl mb-8">
            <h4 className="text-xl tracking-tighter font-bold text-zinc-100 mb-4">Categories</h4>
            <ul>
              {categories.map((category) => (
                <li key={category} className="mb-2">
                  <Link to={`/category/${category.toLowerCase()}`} className="text-zinc-300 hover:text-zinc-100 transition-colors tracking-tighter font-bold">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-3xl p-6 border border-zinc-800 shadow-xl mb-8">
            <h4 className="text-xl tracking-tighter font-bold text-zinc-100 mb-4">Popular Posts</h4>
            <ul>
              {popularPosts.map((post) => (
                <li key={post.title} className="mb-2">
                  <Link to={post.link} className="text-zinc-300 hover:text-zinc-100 transition-colors text-sm tracking-tighter font-bold">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-3xl p-6 border border-zinc-800 shadow-xl">
            <h4 className="text-xl tracking-tighter font-bold text-zinc-100 mb-4">Newsletter</h4>
            <p className="text-zinc-300 text-sm mb-4">Subscribe to get the latest photography tips and travel stories directly to your inbox!</p>
            <input
              type="email"
              placeholder="Your email address"
              className="w-full bg-white/10 border border-white/20 rounded-md py-2 px-3 text-sm text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-100 mb-4"
            />
            <Button className="w-full bg-zinc-100 text-zinc-950 hover:bg-zinc-200 tracking-tighter font-bold rounded-full">Subscribe</Button>
          </div>
        </aside>
      </div>
    </div>
  );
};
