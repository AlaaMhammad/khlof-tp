import { useState } from 'react';

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال النموذج
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }, 3000);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
            <span className="text-xl">→</span>
          </button>
          <h2 className="text-white flex-1">تواصل معنا</h2>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-white rounded-full px-6 py-2 shadow-md mb-6">
            <span className="text-2xl">📧</span>
          </div>
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-4">نسعد بالتواصل معك</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            لديك سؤال؟ اقتراح؟ أو تريد طباخاً خاصاً؟ نحن هنا للمساعدة!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Contact Cards */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
              📱
            </div>
            <h3 className="text-xl text-gray-900 mb-2">اتصل بنا</h3>
            <a href="tel:+966500000000" className="text-orange-600 hover:text-orange-700 block mb-1" dir="ltr">
              +966 50 000 0000
            </a>
            <p className="text-sm text-gray-600">السبت - الخميس: 9 صباحاً - 10 مساءً</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
              ✉️
            </div>
            <h3 className="text-xl text-gray-900 mb-2">راسلنا</h3>
            <a href="mailto:info@khloftp.shop" className="text-orange-600 hover:text-orange-700 block mb-1">
              info@khloftp.shop
            </a>
            <a href="mailto:support@khloftp.shop" className="text-orange-600 hover:text-orange-700 block">
              support@khloftp.shop
            </a>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg">
              📍
            </div>
            <h3 className="text-xl text-gray-900 mb-2">موقعنا</h3>
            <p className="text-gray-700 mb-1">الرياض</p>
            <p className="text-sm text-gray-600">المملكة العربية السعودية</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl text-gray-900 mb-6">أرسل لنا رسالة</h2>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-5xl">✅</span>
                </div>
                <h3 className="text-xl text-gray-900 mb-2">تم الإرسال بنجاح!</h3>
                <p className="text-gray-600">
                  شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">الاسم الكامل *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="أحمد محمد"
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@email.com"
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">رقم الجوال</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+966 5XX XXX XXX"
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">الموضوع *</label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
                  >
                    <option value="">اختر الموضوع</option>
                    <option value="booking">استفسار عن حجز</option>
                    <option value="complaint">شكوى أو مشكلة</option>
                    <option value="suggestion">اقتراح أو تحسين</option>
                    <option value="partnership">شراكة تجارية</option>
                    <option value="technical">مشكلة تقنية</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">الرسالة *</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="اكتب رسالتك هنا..."
                    rows={5}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  إرسال الرسالة 📤
                </button>
              </form>
            )}
          </div>

          {/* Info Section */}
          <div className="space-y-6">
            {/* FAQ */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
              <h3 className="text-xl text-gray-900 mb-4">أسئلة شائعة</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-gray-900 mb-1">كم يستغرق الرد على الاستفسار؟</h4>
                  <p className="text-sm text-gray-600">عادة نرد خلال 24 ساعة في أيام العمل.</p>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">هل يمكن الحجز عبر الواتساب؟</h4>
                  <p className="text-sm text-gray-600">نعم! راسلنا على رقمنا وسنساعدك في الحجز.</p>
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">هل تقدمون خدماتكم خارج الرياض؟</h4>
                  <p className="text-sm text-gray-600">حالياً نخدم الرياض وجدة. نعمل على التوسع قريباً!</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-xl text-gray-900 mb-4">تابعنا على السوشل ميديا</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  <span className="text-xl">📷</span>
                  <span>إنستغرام</span>
                </button>
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  <span className="text-xl">f</span>
                  <span>فيسبوك</span>
                </button>
                <button className="bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  <span className="text-xl">𝕏</span>
                  <span>تويتر</span>
                </button>
                <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                  <span className="text-xl">📱</span>
                  <span>واتساب</span>
                </button>
              </div>
            </div>

            {/* Hoska Dev Banner */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">🚀</span>
                <div>
                  <h3 className="text-lg text-gray-900">تطبيق مُطور بواسطة</h3>
                  <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:text-orange-700 underline">
                    Hoska Dev
                  </a>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                شركة متخصصة في تطوير التطبيقات والحلول البرمجية المبتكرة. نحول أفكارك إلى واقع رقمي.
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a href="https://hoskadev.com/services" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-50 text-gray-700 py-2 px-3 rounded-lg transition-colors text-center">
                  خدماتنا
                </a>
                <a href="https://hoskadev.com/portfolio" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-50 text-gray-700 py-2 px-3 rounded-lg transition-colors text-center">
                  أعمالنا
                </a>
                <a href="https://hoskadev.com/contact" target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-2 px-3 rounded-lg transition-all col-span-2 text-center">
                  تواصل مع Hoska Dev
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-xl text-gray-900 mb-4">أوقات العمل</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">السبت - الأربعاء</span>
                  <span className="text-orange-600">9:00 ص - 10:00 م</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-700">الخميس</span>
                  <span className="text-orange-600">9:00 ص - 8:00 م</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700">الجمعة</span>
                  <span className="text-gray-500">مغلق</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-orange-600 to-red-600 py-16 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl text-white mb-4">جاهز لتجربة طعام استثنائي؟</h2>
          <p className="text-xl text-white/90 mb-8">
            احجز طباخك الخاص الآن واستمتع بوجبات فاخرة في منزلك
          </p>
          <button onClick={onBack} className="inline-block bg-white hover:bg-gray-100 text-orange-600 px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-xl">
            احجز الآن 👨‍🍳
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400 text-sm mb-2">
            © 2024 Khlof TP. جميع الحقوق محفوظة.
          </p>
          <p className="text-gray-500 text-xs">
            تطوير بواسطة{' '}
            <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">
              Hoska Dev
            </a>
            {' '}- شريكك في التحول الرقمي
          </p>
        </div>
      </div>
    </div>
  );
}
