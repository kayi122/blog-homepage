import React, { useState } from 'react';
import { Search, Calendar, User } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "It's All About The Users",
    description: "It's no surprise when the headlines are dominated by Uber—as the fastest-growing, most voracious company in the world of instant gratification...",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop",
    author: "Samantha William",
    date: "Jan 15, 2024",
    category: "Tech"
  },
  {
    id: 2,
    title: "Daily Life of Freelancer, Programmer, and Writer",
    description: "Explore the intricate balance of managing multiple creative and technical roles in the modern digital workspace.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=250&fit=crop",
    author: "Jonathan Anderson",
    date: "Jan 12, 2024",
    category: "Tech"
  },
  {
    id: 3,
    title: "Private Tutorial: Animation based on scroll direction with pull to refresh",
    description: "It's no surprise when the headlines are dominated by Uber—as the fastest-growing, most voracious company in the world of instant...",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop",
    author: "Wayne Adam",
    date: "Jan 10, 2024",
    category: "Tech"
  },
  {
    id: 4,
    title: "Photography Technique: A in-Depth Guide",
    description: "Master the art of photography with essential techniques covering composition, lighting, and post-processing.",
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=250&fit=crop",
    author: "Jonathan Anderson",
    date: "Jan 8, 2024",
    category: "Travel"
  },
  {
    id: 5,
    title: "Beautiful Place in the world",
    description: "Discover breathtaking destinations that showcase nature's most stunning landscapes and hidden gems.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
    author: "Samuel Williamson",
    date: "Jan 5, 2024",
    category: "Travel"
  },
  {
    id: 6,
    title: "I Quit My Job Today",
    description: "Today was my last day as a senior UX designer at Google. I've been working a little over five years...",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop",
    author: "Andrea Kendrick",
    date: "Jan 3, 2024",
    category: "Food"
  },
  {
    id: 7,
    title: "The Ultimate Guide to Street Food",
    description: "Embark on a culinary journey through the world's best street food destinations and authentic flavors.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=250&fit=crop",
    author: "Michael Chen",
    date: "Dec 28, 2023",
    category: "Food"
  },
  {
    id: 8,
    title: "Building Scalable Web Applications",
    description: "Learn the essential principles and best practices for creating web applications that grow with your business.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop",
    author: "Sarah Mitchell",
    date: "Dec 25, 2023",
    category: "Tech"
  },
  {
    id: 9,
    title: "Hidden Beaches of Southeast Asia",
    description: "Uncover the secret paradises and pristine shores that remain untouched by mass tourism.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop",
    author: "David Park",
    date: "Dec 20, 2023",
    category: "Travel"
  }
];

export default function BlogHomepage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [postsPerPage] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = ['All', 'Tech', 'Travel', 'Food'];

  // Filter posts based on category and search query
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Paginate posts
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-green-600">Blogcard</h1>
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition">
              + Create Article
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-8 mb-8 border-b border-gray-200">
          <button className="pb-3 text-gray-900 border-b-2 border-green-500 font-medium">
            Featured Article
          </button>
          <button className="pb-3 text-gray-500 hover:text-gray-700">
            Collections
          </button>
          <button className="pb-3 text-gray-500 hover:text-gray-700">
            Most Recommended
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === category
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        {currentPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {currentPosts.map(post => (
                <article key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full">
                      <span className="text-xs font-bold">+</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {post.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-xs text-gray-600">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs">{post.date}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Previous
                </button>
                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-10 h-10 rounded-lg ${
                        currentPage === i + 1
                          ? 'bg-green-500 text-white'
                          : 'bg-white border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
}
