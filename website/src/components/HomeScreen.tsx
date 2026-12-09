import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'arabic-chef': return 'طباخ عربي';
      case 'international-chef': return 'طباخ عالمي';
      case 'pastry-chef': return 'طباخ حلويات';
      case 'bbq-chef': return 'طباخ شواء';
      case 'healthy-chef': return 'طباخ صحي';
      default: return 'طباخ';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'arabic-chef': return '🍖';
      case 'international-chef': return '🌍';
      case 'pastry-chef': return '🍰';
      case 'bbq-chef': return '🔥';
      case 'healthy-chef': return '🥗';
      default: return '👨‍🍳';
    }
  };

  return (
    <div className="pb-24" dir="rtl">
      {/* Hero Section with Gradient */}
      <div className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 pt-8 pb-32 px-4 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/5 rounded-full"></div>
        
        <div className="relative z-10">
          {/* Welcome Text */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-4xl">👨‍🍳</span>
              <h1 className="text-white">Khlof TP</h1>
            </div>
            <p className="text-white/90 text-sm">طباخ خاص لمنزلك في أي وقت 🍽️</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{orders.length}</div>
              <div className="text-xs text-white/90">إجمالي الطلبات</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{pendingOrders.length}</div>
              <div className="text-xs text-white/90">قيد التحضير</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center border border-white/30">
              <div className="text-2xl text-white mb-1">{completedOrders.length}</div>
              <div className="text-xs text-white/90">مكتملة</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions - Floating Cards */}
      <div className="px-4 -mt-20 relative z-20 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={onSelectService}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">👨‍🍳</span>
            </div>
            <p className="text-gray-800 text-center">اطلب طباخ الآن</p>
          </button>
          
          <button
            onClick={onViewHistory}
            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all active:scale-95 border border-gray-100"
          >
            <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-full w-14 h-14 flex items-center justify-center mb-3 mx-auto">
              <span className="text-3xl">📋</span>
            </div>
            <p className="text-gray-800 text-center">طلباتي السابقة</p>
          </button>
        </div>
      </div>

      {/* Active Orders Section */}
      {pendingOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800">الطلبات النشطة</h3>
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs">
              {pendingOrders.length} طلب
            </span>
          </div>
          <div className="space-y-3">
            {pendingOrders.slice(0, 3).map(order => (
              <div key={order.id} className="bg-gradient-to-br from-white to-orange-50 rounded-2xl p-4 shadow-md border border-orange-100 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                        <p className="text-xs text-gray-600">{order.details}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs whitespace-nowrap ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status === 'pending' ? 'قيد المراجعة' : 'قيد التحضير'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <span>📅</span>
                        <span>{order.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>⏰</span>
                        <span>{order.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>👥</span>
                        <span>{order.numberOfGuests} ضيف</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <span className="text-xs text-gray-600">📍 {order.address}</span>
                      <span className="text-orange-700">{order.price} ر.س</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pendingOrders.length > 3 && (
            <button
              onClick={onViewHistory}
              className="w-full mt-3 bg-white border border-gray-200 hover:border-orange-300 text-gray-700 rounded-xl py-3 transition-colors text-sm"
            >
              عرض جميع الطلبات ({pendingOrders.length})
            </button>
          )}
        </div>
      )}

      {/* Popular Chefs */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">الطباخين الأكثر طلباً</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🍖</span>
            <p className="text-sm mb-1">طباخ عربي</p>
            <p className="text-xs opacity-90">من 350 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🌍</span>
            <p className="text-sm mb-1">طباخ عالمي</p>
            <p className="text-xs opacity-90">من 450 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🍰</span>
            <p className="text-sm mb-1">طباخ حلويات</p>
            <p className="text-xs opacity-90">من 250 ر.س</p>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl p-4 text-white shadow-lg">
            <span className="text-3xl mb-2 block">🔥</span>
            <p className="text-sm mb-1">طباخ شواء</p>
            <p className="text-xs opacity-90">من 300 ر.س</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 rounded-2xl p-5 border border-orange-200 shadow-sm">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 shadow-md">
              <span className="text-2xl">✨</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">لماذا Khlof TP؟</h4>
              <p className="text-sm text-gray-600">طباخين محترفين في خدمتك</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>طباخين معتمدين وذوي خبرة عالية</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>مكونات طازجة وعالية الجودة</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>أسعار واضحة بدون رسوم خفية</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">✓</span>
              </div>
              <span>نظافة تامة والتزام بمعايير السلامة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-4 mb-6">
        <h3 className="text-gray-800 mb-4">آراء العملاء</h3>
        <div className="space-y-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">طباخ ممتاز! الكبسة كانت لذيذة جداً والطباخ كان محترف ونظيف.</p>
            <p className="text-xs text-gray-500">عبدالله السعيد - طباخ عربي</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-2">تجربة رائعة! الحلويات كانت شهية جداً وأبهرت ضيوفي.</p>
            <p className="text-xs text-gray-500">نورة المطيري - طباخ حلويات</p>
          </div>
        </div>
      </div>

      {/* Special Offer Banner */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
              <span className="text-4xl">🎁</span>
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">عرض خاص للعملاء الجدد!</h4>
              <p className="text-sm text-white/90 mb-3">احصل على خصم 15% على أول طلب</p>
              <button
                onClick={onSelectService}
                className="bg-white text-orange-700 px-6 py-2 rounded-lg text-sm hover:bg-orange-50 transition-colors"
              >
                اطلب الآن
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="px-4 mt-6 mb-6">
        <h3 className="text-gray-800 mb-4">كيف يعمل التطبيق؟</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="bg-orange-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-orange-600">1</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 mb-1">اختر نوع الطباخ</p>
              <p className="text-xs text-gray-600">حدد نوع المطبخ المفضل لديك</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="bg-orange-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-orange-600">2</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 mb-1">حدد التفاصيل</p>
              <p className="text-xs text-gray-600">عدد الضيوف، التاريخ، والوقت</p>
            </div>
          </div>
          <div className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="bg-orange-100 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-orange-600">3</span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 mb-1">استمتع بالطعام</p>
              <p className="text-xs text-gray-600">الطباخ يأتي لمنزلك ويحضر الوجبة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
