interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
  onContact: () => void;
}

export function LandingPage({ onGetStarted, onBlog, onContact }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">👨‍🍳</span>
            <span className="text-xl text-gray-800">Khlof TP</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-gray-600 hover:text-orange-600 transition-colors">المميزات</a>
            <a href="#reviews" className="text-gray-600 hover:text-orange-600 transition-colors">الآراء</a>
            <a href="#download" className="text-gray-600 hover:text-orange-600 transition-colors">التحميل</a>
            <button onClick={onBlog} className="text-gray-600 hover:text-orange-600 transition-colors">المدونة</button>
            <button onClick={onContact} className="text-gray-600 hover:text-orange-600 transition-colors">تواصل معنا</button>
            <button onClick={onGetStarted} className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-6 py-2 rounded-full transition-all shadow-md hover:shadow-lg">
              ابدأ الآن
            </button>
          </div>
          <button onClick={onGetStarted} className="md:hidden bg-orange-600 text-white px-4 py-2 rounded-lg">
            دخول
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm mb-6">
                🎉 أطلق تجربة الطهي المنزلي الفاخرة
              </div>
              <h1 className="text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
                طباخ محترف<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
                  في منزلك
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                احجز طباخاً خاصاً متخصصاً في المطبخ العربي، العالمي، الحلويات، أو الشواء. نوفر لك أفضل الطباخين المعتمدين مع مكونات طازجة عالية الجودة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={onGetStarted} className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl">
                  اطلب طباخاً الآن 🍽️
                </button>
                <button onClick={onBlog} className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-full text-lg transition-all shadow-md border-2 border-gray-200">
                  اقرأ المدونة 📖
                </button>
              </div>
              <div className="mt-8 flex items-center gap-8">
                <div>
                  <div className="text-3xl text-orange-600 mb-1">500+</div>
                  <div className="text-sm text-gray-600">طباخ معتمد</div>
                </div>
                <div>
                  <div className="text-3xl text-orange-600 mb-1">10,000+</div>
                  <div className="text-sm text-gray-600">وجبة ناجحة</div>
                </div>
                <div>
                  <div className="text-3xl text-orange-600 mb-1">4.9 ⭐</div>
                  <div className="text-sm text-gray-600">تقييم العملاء</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👨‍🍳</span>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">طباخ عربي متاح الآن</div>
                    <div className="text-xs text-green-600">● متصل</div>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <div className="text-sm text-gray-700 mb-1">📅 التاريخ: اليوم</div>
                    <div className="text-sm text-gray-700">⏰ الوقت: 7:00 مساءً</div>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-3">
                    <div className="text-sm text-gray-700 mb-1">👥 عدد الضيوف: 8 أشخاص</div>
                    <div className="text-sm text-gray-700">🍖 الطلب: كبسة لحم + مقبلات</div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl p-4 text-center">
                  <div className="text-2xl mb-1">450 ر.س</div>
                  <div className="text-sm opacity-90">شامل المكونات والخدمة</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">لماذا Khlof TP؟</h2>
            <p className="text-xl text-gray-600">طباخون محترفون، خدمة متميزة، أسعار عادلة</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg">
                ✅
              </div>
              <h3 className="text-xl text-gray-900 mb-3">طباخون معتمدون</h3>
              <p className="text-gray-600 leading-relaxed">
                جميع الطباخين لدينا معتمدون وذوي خبرة عالية في مجالاتهم. نتحقق من مهاراتهم والتزامهم بمعايير النظافة والسلامة.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8 border border-green-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg">
                🥗
              </div>
              <h3 className="text-xl text-gray-900 mb-3">مكونات طازجة</h3>
              <p className="text-gray-600 leading-relaxed">
                نوفر مكونات طازجة وعالية الجودة لجميع الوجبات. الطباخ يأتي بكل ما تحتاجه لتجربة طهي مثالية.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg">
                💰
              </div>
              <h3 className="text-xl text-gray-900 mb-3">أسعار واضحة</h3>
              <p className="text-gray-600 leading-relaxed">
                لا توجد رسوم خفية. السعر المعروض يشمل الطباخ، المكونات، والأدوات. ادفع نقداً بعد انتهاء الخدمة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Types Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">أنواع الطباخين</h2>
            <p className="text-xl text-gray-600">اختر النوع المناسب لمناسبتك</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { name: 'طباخ عربي', icon: '🍖', desc: 'كبسة، مندي، مظبي', color: 'from-amber-500 to-orange-600' },
              { name: 'طباخ عالمي', icon: '🌍', desc: 'إيطالي، فرنسي، ياباني', color: 'from-blue-500 to-cyan-600' },
              { name: 'طباخ حلويات', icon: '🍰', desc: 'كيك، ماكرون، تيراميسو', color: 'from-pink-500 to-rose-600' },
              { name: 'طباخ شواء', icon: '🔥', desc: 'لحم، دجاج، أسماك', color: 'from-red-500 to-orange-600' },
              { name: 'طباخ صحي', icon: '🥗', desc: 'كيتو، نباتي، متوازن', color: 'from-green-500 to-teal-600' }
            ].map((chef, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all hover:-translate-y-2">
                <div className={`w-16 h-16 bg-gradient-to-br ${chef.color} rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto shadow-lg`}>
                  {chef.icon}
                </div>
                <h3 className="text-center text-gray-900 mb-2">{chef.name}</h3>
                <p className="text-center text-sm text-gray-600">{chef.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600">أكثر من 10,000 عميل راضٍ عن خدماتنا</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'عبدالله السعيد',
                role: 'رجل أعمال',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                rating: 5,
                text: 'تجربة رائعة! الطباخ كان محترفاً جداً والكبسة كانت لذيذة. ضيوفي أعجبوا بالطعام والخدمة المتميزة. بالتأكيد سأطلب مرة أخرى.'
              },
              {
                name: 'نورة المطيري',
                role: 'ربة منزل',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                rating: 5,
                text: 'أفضل خدمة طلبتها على الإطلاق! طباخ الحلويات أبدع في تحضير كيك عيد ميلاد ابنتي. الجميع تساءل من أين أتيت بهذا الطباخ الرائع!'
              },
              {
                name: 'خالد الأحمدي',
                role: 'مهندس برمجيات',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
                rating: 5,
                text: 'كمهندس برمجيات، أقدّر التطبيقات المصممة بشكل جيد. Khlof TP سهل الاستخدام والخدمة ممتازة. شكراً لفريق Hoska Dev على هذا التطبيق الرائع!'
              }
            ].map((review, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <img src={review.image} alt={review.name} className="w-16 h-16 rounded-full border-2 border-orange-200" />
                  <div>
                    <h4 className="text-gray-900">{review.name}</h4>
                    <p className="text-sm text-gray-600">{review.role}</p>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(review.rating)].map((_, j) => (
                        <span key={j} className="text-yellow-400">⭐</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-br from-orange-600 via-red-600 to-pink-600">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <span className="text-6xl mb-6 block">📱</span>
            <h2 className="text-4xl text-white mb-4">حمّل التطبيق الآن</h2>
            <p className="text-xl text-white/90 mb-8">متوفر قريباً على متجر التطبيقات</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl px-8 py-4 text-white cursor-not-allowed opacity-75">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🍎</span>
                <div className="text-right">
                  <div className="text-xs">قريباً على</div>
                  <div className="text-lg">App Store</div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-2xl px-8 py-4 text-white cursor-not-allowed opacity-75">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🤖</span>
                <div className="text-right">
                  <div className="text-xs">قريباً على</div>
                  <div className="text-lg">Google Play</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8">
            <button onClick={onGetStarted} className="bg-white hover:bg-gray-100 text-orange-600 px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl">
              جرّب النسخة التجريبية الآن 🚀
            </button>
          </div>
        </div>
      </section>

      {/* Powered By Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600 mb-4">تطبيق مُطور بواسطة</p>
          <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-white rounded-2xl px-8 py-4 shadow-md hover:shadow-xl transition-all border border-gray-200 group">
            <span className="text-2xl">🚀</span>
            <div className="text-right">
              <div className="text-xl text-gray-900 group-hover:text-orange-600 transition-colors">Hoska Dev</div>
              <div className="text-sm text-gray-600">شريكك في التحول الرقمي</div>
            </div>
          </a>
          <p className="text-sm text-gray-500 mt-4">
            شركة رائدة في تطوير التطبيقات والحلول البرمجية المبتكرة
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl">👨‍🍳</span>
                <span className="text-xl">Khlof TP</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                طباخ خاص لمنزلك في أي وقت. نوفر أفضل الطباخين المعتمدين لتجربة طهي منزلية فاخرة.
              </p>
            </div>
            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <div className="space-y-2 text-sm">
                <a href="#features" className="block text-gray-400 hover:text-white transition-colors">المميزات</a>
                <a href="#reviews" className="block text-gray-400 hover:text-white transition-colors">الآراء</a>
                <button onClick={onBlog} className="block text-gray-400 hover:text-white transition-colors">المدونة</button>
                <button onClick={onContact} className="block text-gray-400 hover:text-white transition-colors">تواصل معنا</button>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">الشركة المطورة</h4>
              <div className="space-y-2 text-sm">
                <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition-colors">
                  🌐 Hoska Dev
                </a>
                <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition-colors">
                  خدماتنا
                </a>
                <a href="https://hoskadev.com/portfolio" target="_blank" rel="noopener noreferrer" className="block text-gray-400 hover:text-white transition-colors">
                  أعمالنا
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-sm">
                <a href="mailto:info@khloftp.shop" className="block text-gray-400 hover:text-white transition-colors">
                  📧 info@khloftp.shop
                </a>
                <a href="tel:+966500000000" className="block text-gray-400 hover:text-white transition-colors" dir="ltr">
                  📱 +966 50 000 0000
                </a>
                <p className="text-gray-400">📍 الرياض، المملكة العربية السعودية</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Khlof TP. جميع الحقوق محفوظة. 
              <span className="mx-2">|</span>
              تطوير بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
