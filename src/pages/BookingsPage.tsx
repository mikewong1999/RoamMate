import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlane, faHotel, faChevronRight, faLock } from '@fortawesome/free-solid-svg-icons'

const BookingsPage = () => {
  return (
    <div className="px-6 space-y-6 pb-10">
      
      {/* 1. 機票區域 */}
      <section>
        <div className="flex justify-between items-center mb-3 px-1">
          <h2 className="font-black text-lg">我的航班</h2>
          <span className="text-xs font-bold text-brand-primary">共 2 趟行程</span>
        </div>

        <div className="bg-white rounded-[2rem] border-2 border-brand-shadow overflow-hidden shadow-ac active:scale-95 transition-transform">
          <div className="bg-brand-primary p-6 text-white relative">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold opacity-80">FLIGHT</p>
                <p className="text-2xl font-black italic">JX 801</p>
              </div>
              <FontAwesomeIcon icon={faPlane} className="text-2xl rotate-45 opacity-40" />
              <div className="text-right">
                <p className="text-[10px] font-bold opacity-80">GATE</p>
                <p className="text-2xl font-black italic">B7</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6">
              <div className="text-center">
                <h3 className="text-3xl font-black">TPE</h3>
                <p className="text-[10px] font-bold">TAIPEI</p>
              </div>
              <div className="flex-1 border-t-2 border-dashed border-white/40 mx-4 relative">
                 <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-brand-primary px-2 text-[10px]">3h 25m</div>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-black">NRT</h3>
                <p className="text-[10px] font-bold">TOKYO</p>
              </div>
            </div>
          </div>

          <div className="flex items-center">
             <div className="w-4 h-8 bg-brand-bg rounded-r-full border-r-2 border-brand-shadow -ml-[2px]" />
             <div className="flex-1 border-t-2 border-dashed border-brand-shadow mx-2" />
             <div className="w-4 h-8 bg-brand-bg rounded-l-full border-l-2 border-brand-shadow -mr-[2px]" />
          </div>

          <div className="p-6 pt-2 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-bold text-brand-secondary">日期</p>
              <p className="font-bold">2024 / 10 / 20</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-brand-secondary">登機時間</p>
              <p className="font-bold">09:50 AM</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 住宿區域 */}
      <section>
        <h2 className="font-black text-lg mb-3 px-1">住宿安排</h2>
        <div className="ac-card flex items-center gap-4">
          <div className="w-16 h-16 bg-brand-shadow rounded-2xl flex items-center justify-center text-brand-secondary text-2xl">
            <FontAwesomeIcon icon={faHotel} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold">新宿格拉斯麗酒店</h3>
            <p className="text-xs opacity-60">15:00 Check-in</p>
          </div>
          <div className="text-brand-primary">
            <FontAwesomeIcon icon={faChevronRight} />
          </div>
        </div>
      </section>

      {/* 3. 隱私保護按鈕 */}
      <button className="w-full py-4 border-2 border-dashed border-brand-shadow rounded-ac text-brand-secondary font-bold text-sm flex items-center justify-center gap-2 active:bg-brand-shadow/20">
        <FontAwesomeIcon icon={faLock} />
        點擊解鎖敏感資訊 (PIN 007)
      </button>

    </div>
  );
};

// 這是最重要的一行！
export default BookingsPage;