import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import { LandingPage } from './components/LandingPage';
import { BlogPage } from './components/BlogPage';
import { BlogArticle1 } from './components/BlogArticle1';
import { BlogArticle2 } from './components/BlogArticle2';
import { BlogArticle3 } from './components/BlogArticle3';
import { ContactPage } from './components/ContactPage';

export type ServiceType = 'arabic-chef' | 'international-chef' | 'pastry-chef' | 'bbq-chef' | 'healthy-chef';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfGuests?: number;
  mealType?: string;
  specialRequests?: string;
  ingredients?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'arabic-chef',
    date: '2024-12-15',
    time: '18:00',
    address: 'حي النرجس، الرياض',
    status: 'pending',
    price: 450,
    details: 'عشاء عربي تقليدي',
    numberOfGuests: 8,
    mealType: 'عشاء',
    specialRequests: 'بدون بهارات حارة',
    ingredients: 'كبسة، سلطات، حلى'
  },
  {
    id: '2',
    serviceType: 'international-chef',
    date: '2024-12-10',
    time: '19:00',
    address: 'حي الملقا، الرياض',
    status: 'completed',
    price: 550,
    details: 'عشاء إيطالي فاخر',
    numberOfGuests: 4,
    mealType: 'عشاء',
    ingredients: 'باستا، بيتزا، تيراميسو'
  },
  {
    id: '3',
    serviceType: 'bbq-chef',
    date: '2024-12-18',
    time: '20:00',
    address: 'حي الياسمين، الرياض',
    status: 'pending',
    price: 380,
    details: 'حفلة شواء خارجية',
    numberOfGuests: 12,
    mealType: 'عشاء',
    specialRequests: 'مشاوي متنوعة',
    ingredients: 'لحم، دجاج، خضار مشوية'
  },
  {
    id: '4',
    serviceType: 'pastry-chef',
    date: '2024-12-05',
    time: '15:00',
    address: 'حي العليا، الرياض',
    status: 'completed',
    price: 320,
    details: 'حفل عيد ميلاد',
    numberOfGuests: 6,
    mealType: 'حلويات',
    ingredients: 'كيك، كب كيك، ماكرون'
  },
  {
    id: '5',
    serviceType: 'healthy-chef',
    date: '2024-12-20',
    time: '13:00',
    address: 'حي السليمانية، الرياض',
    status: 'in-progress',
    price: 280,
    details: 'وجبات صحية أسبوعية',
    numberOfGuests: 2,
    mealType: 'غداء',
    specialRequests: 'نظام كيتو',
    ingredients: 'سلطات، بروتين مشوي، أفوكادو'
  },
  {
    id: '6',
    serviceType: 'arabic-chef',
    date: '2024-11-28',
    time: '14:00',
    address: 'حي الربوة، الرياض',
    status: 'completed',
    price: 500,
    details: 'غداء عائلي كبير',
    numberOfGuests: 15,
    mealType: 'غداء',
    ingredients: 'مندي، مظبي، سلطات، شوربة'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@khloftp.shop';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'blog' | 'blog-article-1' | 'blog-article-2' | 'blog-article-3' | 'contact' | 'login' | 'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('landing');
  const [previousScreen, setPreviousScreen] = useState<string>('landing');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    // صفحة الموقع التعريفي
    if (currentScreen === 'landing') {
      return (
        <LandingPage
          onGetStarted={() => setCurrentScreen('login')}
          onBlog={() => setCurrentScreen('blog')}
          onContact={() => setCurrentScreen('contact')}
        />
      );
    }

    // صفحة المدونة
    if (currentScreen === 'blog') {
      return (
        <BlogPage
          onBack={() => setCurrentScreen('landing')}
          onArticle={(articleId) => {
            if (articleId === 1) setCurrentScreen('blog-article-1');
            else if (articleId === 2) setCurrentScreen('blog-article-2');
            else if (articleId === 3) setCurrentScreen('blog-article-3');
          }}
        />
      );
    }

    // مقالات المدونة
    if (currentScreen === 'blog-article-1') {
      return <BlogArticle1 onBack={() => setCurrentScreen('blog')} />;
    }
    if (currentScreen === 'blog-article-2') {
      return <BlogArticle2 onBack={() => setCurrentScreen('blog')} />;
    }
    if (currentScreen === 'blog-article-3') {
      return <BlogArticle3 onBack={() => setCurrentScreen('blog')} />;
    }

    // صفحة التواصل
    if (currentScreen === 'contact') {
      return <ContactPage onBack={() => setCurrentScreen('landing')} />;
    }
    
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('login')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('login')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onBackToWebsite={() => setCurrentScreen('landing')}
        onPrivacy={() => {
          setPreviousScreen('login');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('login');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-orange-500 to-red-500 sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-9 h-9 rounded-full border-2 border-white shadow-sm"
              />
            )}
            <div>
              <p className="text-white text-sm">{user?.name}</p>
              <p className="text-white/80 text-xs">👨‍🍳 Khlof TP</p>
            </div>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg text-sm transition-colors"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto shadow-lg">
        <div className="flex justify-around py-3 px-2">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group flex-1"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-orange-500 to-red-500 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'home' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'home' ? '🏠' : '🏘️'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group flex-1"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'service' || currentScreen === 'order' ? '👨‍🍳' : '🍳'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-amber-600 font-medium'
                  : 'text-gray-600'
              }`}>
                اطلب طباخ
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-amber-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group flex-1"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-green-500 to-teal-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'history' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'history' ? '📋' : '📄'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-green-600 font-medium'
                  : 'text-gray-600'
              }`}>
                طلباتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group flex-1"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg scale-110'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <span className={`text-xl transition-all ${
                  currentScreen === 'profile' ? 'filter drop-shadow-sm' : ''
                }`}>
                  {currentScreen === 'profile' ? '👤' : '👥'}
                </span>
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile'
                  ? 'text-purple-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {currentScreen === 'profile' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}