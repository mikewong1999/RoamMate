import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUtensils, faShoppingBag, faBus, faPlus, faCoins } from '@fortawesome/free-solid-svg-icons'

const ExpensePage = () => {
  // 假資料：模擬支出清單
  const [expenses] = useState([
    { id: 1, title: '一蘭拉麵', amount: 980, currency: 'JPY', category: '美食', icon: faUtensils, color: 'text-pink-500' },
    { id: 2, title: 'Suica 加值', amount: 2000, currency: 'JPY', category: '交通', icon: faBus, color: 'text-blue-500' },
    { id: 3, title: '藥妝店買爆', amount: 15400, currency: 'JPY', category: '購物', icon: faShoppingBag, color: 'text-orange-500' },
  ]);

  // 簡單計算總額 (假設匯率 0.21)
  const totalJPY = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalTWD = Math.round(totalJPY * 0.21);

  return (
    <div className="px-6 space-y-6 pb-10">
      
      {/* 1. 總支出大卡牌 */}
      <section className="ac-card bg-brand-primary text-white !border-none text-center py-8 relative overflow-hidden">
        {/* 背景裝飾大圖標 */}
        <FontAwesomeIcon icon={faCoins} className="absolute -right-4 -bottom-4 text-8xl opacity-10 rotate-12" />
        
        <p className="text-xs font-black opacity-80 uppercase tracking-widest mb-2">Total Expenses</p>
        <h2 className="text-4xl font-black mb-1">¥ {totalJPY.toLocaleString()}</h2>
        <p className="text-sm font-bold opacity-80">約 NT$ {totalTWD.toLocaleString()}</p>
      </section>

      {/* 2. 快捷分類 (按鈕感) */}
      <div className="grid grid-cols-3 gap-3">
        <div className="ac-card !p-3 text-center active:scale-95 transition-transform">
          <FontAwesomeIcon icon={faUtensils} className="text-pink-500 mb-1" />
          <p className="text-[10px] font-black">美食</p>
        </div>
        <div className="ac-card !p-3 text-center active:scale-95 transition-transform">
          <FontAwesomeIcon icon={faBus} className="text-blue-500 mb-1" />
          <p className="text-[10px] font-black">交通</p>
        </div>
        <div className="ac-card !p-3 text-center active:scale-95 transition-transform">
          <FontAwesomeIcon icon={faShoppingBag} className="text-orange-500 mb-1" />
          <p className="text-[10px] font-black">購物</p>
        </div>
      </div>

      {/* 3. 支出清單 */}
      <section className="space-y-3">
        <h3 className="font-black text-lg px-1 text-brand-text">今日明細</h3>
        {expenses.map(item => (
          <div key={item.id} className="ac-card flex items-center gap-4 hover:translate-y-[-2px]">
            <div className={`w-10 h-10 rounded-full bg-brand-bg flex items-center justify-center ${item.color}`}>
              <FontAwesomeIcon icon={item.icon} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm">{item.title}</h4>
              <p className="text-[10px] font-bold opacity-40">{item.category}</p>
            </div>
            <div className="text-right">
              <p className="font-black text-brand-text">¥ {item.amount.toLocaleString()}</p>
              <p className="text-[10px] font-bold opacity-30">NT$ {Math.round(item.amount * 0.21)}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 4. 懸浮新增按鈕 (視覺佔位) */}
      <button className="ac-btn w-full !bg-brand-secondary mt-4">
        <FontAwesomeIcon icon={faPlus} />
        新增一筆支出
      </button>

    </div>
  );
};

export default ExpensePage;