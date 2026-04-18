import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faCalendarDay, faTicketAlt, faWallet, faBook, faCheckSquare, faUsers 
} from '@fortawesome/free-solid-svg-icons'

// 1. 直接在這裡定義類型，不要從 App 或 types 引入
type LocalTabType = 'schedule' | 'bookings' | 'expense' | 'journal' | 'planning' | 'members';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const BottomNav = ({ activeTab, setActiveTab }: BottomNavProps) => {
  const tabs = [
    { id: 'schedule', label: '行程', icon: faCalendarDay },
    { id: 'bookings', label: '預訂', icon: faTicketAlt },
    { id: 'expense', label: '記帳', icon: faWallet },
    { id: 'journal', label: '日誌', icon: faBook },
    { id: 'planning', label: '準備', icon: faCheckSquare },
    { id: 'members', label: '成員', icon: faUsers },
  ];

  return (
    <nav className="fixed bottom-6 left-4 right-4 bg-white/80 backdrop-blur-md h-20 rounded-[2rem] shadow-ac border-2 border-brand-shadow flex items-center justify-around px-2 z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center justify-center transition-all duration-200 w-12 h-12 rounded-2xl relative ${
            activeTab === tab.id ? "text-brand-primary scale-110" : "text-brand-secondary opacity-40"
          }`}
        >
          <FontAwesomeIcon icon={tab.icon} className="text-xl" />
          <span className="text-[10px] mt-1 font-black">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;