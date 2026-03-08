import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const PostDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  // Placeholder data for a single post
  const post = {
    id: id,
    title: `Detailed Post Title for ID ${id}`,
    imageUrl: `https://via.placeholder.com/1200x600/09090b/fafafa?text=Post_Image_${id}`,
    content: `This is the detailed content for post number ${id}. It covers various aspects of travel photography, from technical tips to ethical considerations. The journey through this landscape was truly inspiring, offering countless opportunities to capture its raw beauty. Every photograph tells a story, and this one speaks of resilience and wonder. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
    author: 'Alex Traveler',
    date: 'October 27, 2023',
    tags: ['travel', 'photography', 'adventure', 'landscape'],
  };

  if (!post) {
    return <div className="container mx-auto px-4 py-8 max-w-7xl text-zinc-100">Post not found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="glass rounded-3xl p-8 border border-zinc-800 shadow-2xl">
        <img src={post.imageUrl} alt={post.title} className="w-full h-96 object-cover rounded-2xl mb-6" />
        <h1 className="text-5xl tracking-tighter font-bold text-zinc-100 mb-4">{post.title}</h1>
        <p className="text-zinc-400 text-sm mb-6">
          By <span className="text-zinc-100">{post.author}</span> on {post.date}
        </p>
        <div className="prose prose-invert text-zinc-300 mb-8">
          <p>{post.content}</p>
          {/* More content paragraphs */}
          <p>Another paragraph expanding on the details of the trip and the unique challenges faced during the photoshoot. The light changed rapidly, demanding quick adjustments, but the results were well worth the effort.</p>
          <h3>Key Takeaways</h3>
          <ul>
            <li>Always be prepared for sudden weather changes.</li>
            <li>Interact with locals for authentic shots.</li>
            <li>Experiment with different angles and perspectives.</li>
          </ul>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {post.tags.map((tag) => (
            <span key={tag} className="bg-white/10 text-zinc-100 text-xs px-3 py-1 rounded-full tracking-tighter font-bold">
              {tag}
            </span>
          ))}
        </div>
        <Link to="/">
          <Button className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200 tracking-tighter font-bold rounded-full">Back to Blog</Button>
        </Link>
      </div>
    </div>
  );
};
