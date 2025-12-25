
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, ShoppingCart, Activity, ShieldAlert, 
  Settings, Bell, Menu, X, Flame, Link as LinkIcon, 
  ShieldCheck, ClipboardList, Database, HeartPulse, Key
} from 'lucide-react';
import DashboardOverview from './components/DashboardOverview';
import OrderManagement from './components/OrderManagement';
import SensorMonitor from './components/SensorMonitor';
import AISupport from './components/AISupport';
import SensorPairing from './components/SensorPairing';
import AdminPanel from './components/AdminPanel';
import LandingPage from './components/LandingPage';

type View = 'dashboard' | 'orders' | 'sensors' | 'pairing' | 'support' | 'admin' | 'landing';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('landing');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [otp, setOtp] = useState('');

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleAdminAccess = () => {
    if (isAdminAuthenticated) {
      setActiveView('admin');
    } else {
      setShowAdminLogin(true);
    }
  };

  const loginAdmin = () => {
    if (adminPassword === 'admin2025') {
      setShowAdminLogin(false);
      setShow2FA(true);
    } else {
      alert('كلمة المرور غير صحيحة - يرجى مراجعة المسؤول الرئيسي');
    }
  };

  const verify2FA = () => {
    if (otp === '1234') {
      setIsAdminAuthenticated(true);
      setShow2FA(false);
      setActiveView('admin');
      setAdminPassword('');
      setOtp('');
    } else {
      alert('رمز التحقق غير صحيح');
    }
  };

  if (activeView === 'landing') {
    return <LandingPage onEnter={() => setActiveView('dashboard')} />;
  }

  const navItems = [
    { id: 'dashboard', label: 'الرئيسية', icon: LayoutDashboard },
    { id: 'orders', label: 'إدارة الطلبات', icon: ShoppingCart },
    { id: 'sensors', label: 'المراقبة المباشرة', icon: Activity },
    { id: 'pairing', label: 'ربط الحساسات', icon: LinkIcon },
    { id: 'support', label: 'مساعد جازولين AI', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#fdfaf8] text-slate-900 overflow-hidden font-['Tajawal']">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 right-0 z-40 w-72 bg-white border-l shadow-2xl transition-transform duration-500 ease-in-out
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-8 flex items-center gap-4 cursor-pointer" onClick={() => setActiveView('landing')}>
            <div className="w-12 h-12 flame-gradient rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
              <Flame size={28} />
            </div>
            <div>
              <span className="font-extrabold text-3xl tracking-tighter text-burgundy block">gasoline</span>
              <span className="text-[10px] uppercase tracking-widest text-orange-600 font-bold">Smart Energy</span>
            </div>
          </div>

          <nav className="flex-1 px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id as View);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group
                  ${activeView === item.id 
                    ? 'flame-gradient text-white shadow-lg shadow-orange-100' 
                    : 'text-slate-400 hover:bg-orange-50 hover:text-orange-600'}
                `}
              >
                <item.icon size={22} className={`${activeView === item.id ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'}`} />
                <span className="font-bold text-lg">{item.label}</span>
              </button>
            ))}
            
            <div className="pt-4 mt-4 border-t border-slate-100">
              <button
                onClick={handleAdminAccess}
                className={`
                  w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300
                  ${activeView === 'admin' 
                    ? 'bg-burgundy text-white shadow-lg' 
                    : 'text-slate-500 hover:bg-slate-100'}
                `}
              >
                <ShieldAlert size={22} />
                <span className="font-bold text-lg">لوحة الإدارة</span>
              </button>
            </div>
          </nav>

          <div className="p-6 space-y-3">
            <div className="bg-emerald-600 p-4 rounded-2xl text-white flex items-center gap-3 shadow-lg shadow-emerald-100">
              <HeartPulse size={20} className="animate-pulse" />
              <div className="text-xs font-black uppercase">نظام Gas-Safe نشط</div>
            </div>
            <div className="bg-slate-900 p-5 rounded-3xl text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="relative z-10">
                <p className="text-[10px] text-slate-400 font-bold mb-1 tracking-widest uppercase">الوصول الرئيسي</p>
                <p className="font-bold text-lg">أدمن Gasoline</p>
                <div className="flex items-center gap-2 mt-2 text-[10px] text-green-400 font-bold">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                   وصول كامل مشفر (E2EE)
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen relative">
        <header className="md:hidden bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50 border-b">
          <div className="flex items-center gap-2" onClick={() => setActiveView('landing')}>
            <div className="w-8 h-8 flame-gradient rounded-lg flex items-center justify-center text-white">
              <Flame size={18} />
            </div>
            <span className="font-extrabold text-xl text-burgundy">gasoline</span>
          </div>
          <button onClick={toggleSidebar} className="p-2 text-burgundy">
            {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </header>

        <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
          <div className="min-h-[70vh]">
            {activeView === 'dashboard' && <DashboardOverview />}
            {activeView === 'orders' && <OrderManagement />}
            {activeView === 'sensors' && <SensorMonitor />}
            {activeView === 'pairing' && <SensorPairing />}
            {activeView === 'support' && <AISupport />}
            {activeView === 'admin' && <AdminPanel />}
          </div>
        </div>

        {/* Admin Login Modal (Step 1) */}
        {showAdminLogin && (
          <div className="fixed inset-0 z-[100] bg-burgundy/80 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl space-y-8 animate-in zoom-in duration-300 border border-white/20">
              <div className="text-center">
                <div className="w-20 h-20 bg-burgundy rounded-[2rem] flex items-center justify-center text-white mx-auto mb-6 shadow-2xl">
                  <ShieldAlert size={40} />
                </div>
                <h3 className="text-3xl font-black text-burgundy">تسجيل دخول المسؤول</h3>
                <p className="text-slate-500 font-medium mt-2">يرجى إدخال كلمة المرور للوصول إلى مركز التحكم</p>
              </div>
              <div className="space-y-4">
                <input 
                  type="password" 
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && loginAdmin()}
                  placeholder="كلمة المرور"
                  className="w-full bg-slate-50 border-2 border-slate-100 p-6 rounded-3xl focus:border-burgundy outline-none transition-all text-center text-3xl tracking-[0.4em] font-black"
                />
                <div className="flex gap-4">
                  <button onClick={() => setShowAdminLogin(false)} className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all">إلغاء</button>
                  <button onClick={loginAdmin} className="flex-[2] py-5 bg-burgundy text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl">تحقق</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2FA Modal (Step 2) */}
        {show2FA && (
          <div className="fixed inset-0 z-[101] bg-burgundy/90 backdrop-blur-xl flex items-center justify-center p-6 animate-in zoom-in duration-300">
            <div className="bg-white w-full max-w-md rounded-[3rem] p-12 shadow-2xl text-center space-y-8">
              <div className="w-24 h-24 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Key size={48} />
              </div>
              <div>
                <h3 className="text-3xl font-black text-burgundy">المصادقة الثنائية (2FA)</h3>
                <p className="text-slate-500 mt-2 font-medium">أدخل الرمز المرسل إلى هاتفك (تجريبي: 1234)</p>
              </div>
              <input 
                type="text" 
                maxLength={4}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-100 p-6 rounded-3xl focus:border-orange-500 outline-none transition-all text-center text-5xl tracking-[0.5em] font-black text-burgundy"
                placeholder="0000"
              />
              <button onClick={verify2FA} className="w-full py-6 flame-gradient text-white rounded-3xl font-black text-xl shadow-2xl shadow-orange-100">تأكيد الهوية</button>
            </div>
          </div>
        )}
      </main>

      {isSidebarOpen && (
        <div className="fixed inset-0 bg-burgundy/40 backdrop-blur-sm z-30 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}
    </div>
  );
};

export default App;
