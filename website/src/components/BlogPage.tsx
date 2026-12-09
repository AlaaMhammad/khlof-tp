interface BlogPageProps {
  onBack: () => void;
  onArticle: (articleId: number) => void;
}

export function BlogPage({ onBack, onArticle }: BlogPageProps) {
  const articles = [
    {
      id: 1,
      title: 'كيف تبني تطبيق موبايل احترافي: دليل شامل من Hoska Dev',
      excerpt: 'اكتشف الخطوات العملية والتقنيات الحديثة لبناء تطبيقات موبايل ناجحة من خلال خبرة فريق Hoska Dev في تطوير تطبيق Khlof TP',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
      author: 'فريق Hoska Dev',
      date: '15 ديسمبر 2024',
      readTime: '10 دقائق',
      category: 'تطوير التطبيقات'
    },
    {
      id: 2,
      title: 'أهمية واجهة المستخدم في نجاح التطبيقات: تجربة Khlof TP',
      excerpt: 'تعرف على أسرار تصميم واجهات مستخدم جذابة وفعّالة وكيف طبقنا في Hoska Dev أفضل الممارسات في تطبيق Khlof TP',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop',
      author: 'فريق التصميم - Hoska Dev',
      date: '12 ديسمبر 2024',
      readTime: '12 دقيقة',
      category: 'تصميم UI/UX'
    },
    {
      id: 3,
      title: 'استراتيجيات تطوير التطبيقات السحابية: خبرات Hoska Dev',
      excerpt: 'استكشف كيف تستفيد من الحلول السحابية لبناء تطبيقات قابلة للتوسع والنمو، مع أمثلة عملية من مشاريع Hoska Dev الناجحة',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop',
      author: 'المهندس أحمد - Hoska Dev',
      date: '10 ديسمبر 2024',
      readTime: '15 دقيقة',
      category: 'الحوسبة السحابية'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
            <span className="text-xl">→</span>
          </button>
          <h2 className="text-white flex-1">مدونة Khlof TP</h2>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-white rounded-full px-6 py-2 shadow-md mb-6">
            <span className="text-2xl">📚</span>
          </div>
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-4">مدونة التقنية والتطوير</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            اكتشف أحدث الاتجاهات في تطوير التطبيقات والحلول التقنية من خبراء Hoska Dev
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <button
              key={article.id}
              onClick={() => onArticle(article.id)}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 text-right"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-orange-600 text-white px-3 py-1 rounded-full text-xs">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl text-gray-900 mb-3 leading-tight hover:text-orange-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <span>✍️</span>
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>📅 {article.date}</span>
                    <span>⏱️ {article.readTime}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-orange-600 to-red-600 py-16 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl text-white mb-4">هل تحتاج إلى تطوير تطبيقك الخاص؟</h2>
          <p className="text-xl text-white/90 mb-8">
            فريق Hoska Dev جاهز لتحويل فكرتك إلى واقع رقمي
          </p>
          <a
            href="https://hoskadev.com/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white hover:bg-gray-100 text-orange-600 px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl"
          >
            تواصل مع Hoska Dev 🚀
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            مدونة Khlof TP - تطوير بواسطة{' '}
            <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">
              Hoska Dev
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
