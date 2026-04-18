import { useState, useEffect } from 'react'
import { db } from '../services/firebase'
import { collection, onSnapshot, query, addDoc, orderBy, where } from 'firebase/firestore'
import { format, eachDayOfInterval, parseISO } from 'date-fns'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faClock, faSun, faCloud, faCloudShowersHeavy, faBolt, faSnowflake } from '@fortawesome/free-solid-svg-icons'
import type { Trip } from '../types'

const WEATHER_API_KEY = "你的_OPENWEATHER_API_KEY"; // 👈 填入你的 Key

// --- 獨立的天氣小零件 ---
const WeatherBadge = ({ city }: { city: string }) => {
  const [weather, setWeather] = useState<{ temp: number; icon: any } | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
        );
        const data = await response.json();
        if (data.cod === 200) {
          const code = data.weather[0].main;
          let icon = faCloud;
          if (code === 'Clear') icon = faSun;
          if (code === 'Rain') icon = faCloudShowersHeavy;
          if (code === 'Snow') icon = faSnowflake;
          if (code === 'Thunderstorm') icon = faBolt;
          
          setWeather({ temp: Math.round(data.main.temp), icon: icon });
        }
      } catch (e) { console.error(e); }
    };
    if (city) fetchWeather();
  }, [city]);

  if (!weather) return <div className="text-[10px] font-bold opacity-30 italic">正在取得 {city} 天氣...</div>;

  return (
    <div className="flex items-center gap-2 bg-blue-50 text-blue-500 px-3 py-1 rounded-full text-xs font-black border border-blue-100 shadow-sm animate-fade-in">
      <FontAwesomeIcon icon={weather.icon} />
      <span>{city}: {weather.temp}°C</span>
    </div>
  );
};

// --- 主頁面 ---
const SchedulePage = ({ activeTrip }: { activeTrip: Trip }) => {
  const [items, setItems] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');

  const dates = eachDayOfInterval({
    start: parseISO(activeTrip.startDate),
    end: parseISO(activeTrip.endDate)
  }).map(d => format(d, 'MM/dd'));

  useEffect(() => { setSelectedDate(dates[0]); }, [activeTrip.id]);

  useEffect(() => {
    if (!selectedDate) return;
    const q = query(
      collection(db, "schedules"), 
      where("tripId", "==", activeTrip.id),
      where("date", "==", selectedDate),
      orderBy("time", "asc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [selectedDate, activeTrip.id]);

  const addItem = async () => {
    const time = window.prompt("時間 (例如 10:00)？", "10:00");
    const title = window.prompt("行程內容？");
    if (time && title) {
      await addDoc(collection(db, "schedules"), {
        tripId: activeTrip.id,
        date: selectedDate,
        time,
        title,
        createdAt: new Date()
      });
    }
  };

  return (
    <div className="px-6 space-y-6 pb-20">
      {/* 1. 天氣區塊：改到最上方，統一顯示城市的氣溫 */}
      <div className="flex justify-between items-center px-1">
          <p className="text-[10px] font-black uppercase opacity-40 tracking-widest italic">Current Weather</p>
          <WeatherBadge city={activeTrip.city || 'Tokyo'} />
      </div>

      {/* 日期選擇器 */}
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {dates.map((date, index) => (
          <button 
            key={date}
            onClick={() => setSelectedDate(date)}
            className={`flex-shrink-0 w-16 h-20 rounded-[1.5rem] flex flex-col items-center justify-center border-2 transition-all ${
              selectedDate === date ? "bg-brand-primary border-brand-primary text-white shadow-ac" : "bg-white border-brand-shadow text-brand-text"
            }`}
          >
            <span className="text-[10px] font-bold opacity-60">DAY</span>
            <span className="text-xl font-black">{index + 1}</span>
            <span className="text-[10px] font-bold">{date}</span>
          </button>
        ))}
      </div>

      {/* 時間軸 */}
      <div className="space-y-6 relative">
        <div className="absolute left-[21px] top-2 bottom-0 w-0.5 border-l-2 border-dashed border-brand-shadow" />
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 relative z-10">
            <div className="w-11 h-11 rounded-full bg-white border-2 border-brand-shadow flex items-center justify-center shadow-sm">
               <FontAwesomeIcon icon={faClock} className="text-brand-primary text-sm" />
            </div>
            <div className="ac-card flex-1 !p-4">
              <span className="text-xs font-black text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full">{item.time}</span>
              <h3 className="font-bold text-brand-text mt-1">{item.title}</h3>
            </div>
          </div>
        ))}
        <button onClick={addItem} className="ml-14 w-44 ac-btn !py-2 !text-xs !bg-brand-secondary">
          <FontAwesomeIcon icon={faPlus} /> 加入新行程
        </button>
      </div>
    </div>
  );
};

export default SchedulePage;