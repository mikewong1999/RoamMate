import { useState, useEffect } from 'react'
import { db, loginAnonymously } from './services/firebase'
import { collection, onSnapshot, query, orderBy, addDoc } from 'firebase/firestore'
import BottomNav from './components/BottomNav'
import SchedulePage from './pages/SchedulePage'
import BookingsPage from './pages/BookingsPage'
import ExpensePage from './pages/ExpensePage'
import JournalPage from './pages/JournalPage'
import PlanningPage from './pages/PlanningPage'
import MembersPage from './pages/MembersPage'
import type { TabType, Trip } from './types'

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('schedule');
  const [trips, setTrips] = useState<Trip[]>([]);
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);

  useEffect(() => {
    loginAnonymously();
    const q = query(collection(db, "trips"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tripData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Trip));
      setTrips(tripData);
      if (tripData.length > 0 && !activeTrip) {
        setActiveTrip(tripData[0]);
      }
    });
    return () => unsubscribe();
  }, [activeTrip]);

const handleAddTrip = async () => {
    const name = window.prompt("旅程名稱？ (例如：日本關東行)", "東京之旅");
    const city = window.prompt("目的地城市 (請輸入英文，抓天氣才準！例如: Tokyo)", "Tokyo"); // 👈 新增這行
    const start = window.prompt("開始日期 (YYYY-MM-DD)？", "2024-10-20");
    const end = window.prompt("結束日期 (YYYY-MM-DD)？", "2024-10-25");

    if (name && city && start && end) {
      try {
        await addDoc(collection(db, "trips"), {
          name: name,
          city: city, // 👈 儲存城市名
          startDate: start,
          endDate: end,
          createdAt: new Date()
        });
        alert("旅程建立成功！");
      } catch (error) {
        alert("建立失敗");
      }
    }
  };
  const renderContent = () => {
    if (!activeTrip) return (
      <div className="p-10 text-center opacity-40 font-bold">點擊右上方 + 建立你的第一個旅程！</div>
    );

    switch (activeTab) {
      case 'schedule': return <SchedulePage activeTrip={activeTrip} />;
      case 'bookings': return <BookingsPage />;
      case 'expense': return <ExpensePage />;
      case 'journal': return <JournalPage />;
      case 'planning': return <PlanningPage />;
      case 'members': return <MembersPage />;
      default: return <SchedulePage activeTrip={activeTrip} />;
    }
  };

  return (
    <div className="min-h-screen pb-32">
      <header className="p-8 pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-brand-text italic">RoamMate</h1>
          <select 
            className="text-xs font-bold text-brand-primary bg-transparent outline-none"
            value={activeTrip?.id || ''}
            onChange={(e) => setActiveTrip(trips.find(t => t.id === e.target.value) || null)}
          >
            {trips.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <button onClick={handleAddTrip} className="w-10 h-10 bg-white rounded-full border-2 border-brand-shadow flex items-center justify-center shadow-sm active:scale-90 transition-all">
          +
        </button>
      </header>
      <main>{renderContent()}</main>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  )
}

export default App