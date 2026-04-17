const blogPosts = {
  "1": {
    title: "Essential Tips for Your First Umrah Journey",
    content: `
      <p>Embarking on your first Umrah journey is a deeply spiritual experience that requires both spiritual and practical preparation. Here are essential tips to ensure a smooth and meaningful pilgrimage.</p>

      <h2>Spiritual Preparation</h2>
      <p>Begin your preparation with sincere intention (Niyyah) and learn the basic rituals of Umrah. Read about the significance of each step and reflect on your spiritual goals.</p>

      <h2>Practical Preparation</h2>
      <p>Ensure you have all necessary documents including a valid passport, visa, and vaccination certificates. Pack light, modest clothing suitable for the Saudi climate.</p>

      <h2>Health Considerations</h2>
      <p>Consult your doctor before travel and stay hydrated. The physical demands of Umrah can be significant, especially during Tawaf and Sa'i.</p>

      <h2>During Your Journey</h2>
      <p>Follow the guidance of your tour leader and maintain Ihram rules strictly. Take time to reflect and pray at each sacred site.</p>
    `,
    date: "2024-01-15",
    readTime: "5 min read"
  },
  "2": {
    title: "Best Time to Perform Umrah: Seasonal Guide",
    content: `
      <p>Choosing the right time for Umrah can significantly enhance your spiritual experience and comfort during the pilgrimage.</p>

      <h2>Ramadan (Peak Season)</h2>
      <p>Ramadan offers the most spiritually charged atmosphere with Taraweeh prayers and increased rewards. However, expect larger crowds and higher accommodation costs.</p>

      <h2>Winter Months (November - February)</h2>
      <p>Milder temperatures make physical rituals more comfortable. This is a popular time with moderate crowds and reasonable pricing.</p>

      <h2>Summer Months (June - August)</h2>
      <p>Very hot temperatures can make outdoor rituals challenging. Fewer crowds but requires careful health management.</p>

      <h2>Shoulder Seasons (March - May, September - October)</h2>
      <p>Balanced weather conditions with fewer crowds than peak season. Generally more affordable and comfortable.</p>
    `,
    date: "2024-01-10",
    readTime: "4 min read"
  },
  "3": {
    title: "Understanding Umrah Rituals: A Complete Guide",
    content: `
      <p>Umrah consists of specific rituals that hold deep spiritual significance. Understanding each step helps you perform them with proper devotion.</p>

      <h2>Ihram</h2>
      <p>The state of ritual purity and consecration. Men wear two white cloths, women wear modest clothing. Intentions are made and certain restrictions apply.</p>

      <h2>Tawaf</h2>
      <p>Circumambulating the Kaaba seven times in a counterclockwise direction. Each circuit represents different aspects of faith and submission.</p>

      <h2>Sa'i</h2>
      <p>Walking seven times between the hills of Safa and Marwa, commemorating Hajar's search for water for her son Ismail.</p>

      <h2>Taqseer</h2>
      <p>Shortening the hair, marking the completion of Umrah rituals and exiting the state of Ihram.</p>

      <h2>Spiritual Significance</h2>
      <p>Each ritual symbolizes complete submission to Allah and commemorates the trials of Prophet Ibrahim and his family.</p>
    `,
    date: "2024-01-05",
    readTime: "7 min read"
  }
};

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Post Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
          <header className="mb-8">
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
              <span>{new Date(post.date).toLocaleDateString()}</span>
              <span className="mx-2">•</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {post.title}
            </h1>
          </header>

          <div
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  );
}