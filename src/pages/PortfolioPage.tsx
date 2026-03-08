import React from 'react';
import { Link } from 'react-router-dom';

export const PortfolioPage = () => {
  const images = [
    { id: '1', src: 'https://via.placeholder.com/600x400/09090b/fafafa?text=Mountainscape', title: 'Majestic Peaks', category: 'Landscape' },
    { id: '2', src: 'https://via.placeholder.com/600x400/09090b/fafafa?text=City_Lights', title: 'Urban Glow', category: 'Cityscape' },
    { id: '3', src: 'https://via.placeholder.com/600x400/09090b/fafafa?text=Wildlife_Portrait', title: 'Serengeti Wildlife', category: 'Wildlife' },
    { id: '4', src: 'https://via.placeholder.com/600x400/09090b/fafafa?text=Coastal_Sunset', title: 'Coastal Sunset', category: 'Landscape' },
    { id: '5', src: 'https://via.placeholder.com/600x400/09090b/fafafa?text=Ancient_Ruins', title: 'Echoes of History', category: 'Culture' },
    { id: '6', src: 'https://via.placeholder.com/600x400/09090b/fafafa?text=Desert_Dunes', title: 'Desert Serenity', category: 'Landscape' },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-5xl tracking-tighter font-bold text-zinc-100 mb-8 text-center">Our Portfolio</h1>
      <p className="text-zinc-300 text-lg text-center mb-12">A curated collection of our finest travel photography from around the globe.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((image) => (
          <div key={image.id} className="glass rounded-3xl p-4 border border-zinc-800 shadow-xl flex flex-col items-center">
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-64 object-cover rounded-2xl mb-4"
            />
            <h2 className="text-xl tracking-tighter font-bold text-zinc-100 mb-2">{image.title}</h2>
            <p className="text-zinc-400 text-sm">Category: {image.category}</p>
            {/* Optionally add a link to a detail page for each image */}
            {/* <Link to={`/portfolio/${image.id}`} className="mt-4 text-zinc-100 hover:text-zinc-300 transition-colors tracking-tighter font-bold">View Details</Link> */}
          </div>
        ))}
      </div>
    </div>
  );
};
