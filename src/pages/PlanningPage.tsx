import { useState, useEffect } from 'react'
import { db } from '../services/firebase' // 拿到資料庫
import { collection, onSnapshot, query, addDoc, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheckCircle, faCircle, faSuitcase, faListUl, faShoppingBasket, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons'

const PlanningPage = () => {
  const [items, setItems] = useState<any[]>([]);

  // 1. 【核心】從雲端抓取資料
  useEffect(() => {
    // 建立一個連線，監聽 "planning" 資料夾裡的變動
    const q = query(collection(db, "planning"), orderBy("createdAt", "desc"));
    
    // 當雲端有任何變動，這段程式碼就會自動跑一次
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setItems(data); // 更新畫面
    });

    return () => unsubscribe(); // 離開頁面時關閉連線
  }, []);

  // 2. 【新增】往雲端寫入資料
  const addItem = async (category: string) => {
    const text = window.prompt("要新增什麼呢？");
    if (text) {
      try {
        await addDoc(collection(db, "planning"), {
          text,
          category,
          checked: false,
          createdAt: new Date()
        });
      } catch (e) {
        alert("新增失敗，請檢查 Firebase 規則設定！");
      }
    }
  };

  // 3. 【更新】切換勾選狀態
  const toggleItem = async (id: string, currentStatus: boolean) => {
    const itemRef = doc(db, "planning", id);
    await updateDoc(itemRef, { checked: !currentStatus });
  };

  // 4. 【刪除】移除項目
  const deleteItem = async (id: string, e: any) => {
    e.stopPropagation(); // 防止點到刪除卻觸發勾選
    if (window.confirm("確定要刪除嗎？")) {
      await deleteDoc(doc(db, "planning", id));
    }
  };

  const renderSection = (title: string, icon: any, category: string) => (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <FontAwesomeIcon icon={icon} className="text-brand-secondary" />
        <h2 className="font-black text-lg">{title}</h2>
      </div>
      
      {items.filter(i => i.category === category).map(item => (
        <div 
          key={item.id} 
          onClick={() => toggleItem(item.id, item.checked)}
          className={`ac-card flex items-center gap-4 cursor-pointer transition-all ${item.checked ? 'opacity-40' : ''}`}
        >
          <FontAwesomeIcon 
            icon={item.checked ? faCheckCircle : faCircle} 
            className={`text-xl ${item.checked ? 'text-brand-primary' : 'text-brand-shadow'}`} 
          />
          <span className={`font-bold flex-1 ${item.checked ? 'line-through' : ''}`}>
            {item.text}
          </span>
          <button onClick={(e) => deleteItem(item.id, e)} className="text-brand-shadow hover:text-red-400 p-1">
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </div>
      ))}
      
      <button 
        onClick={() => addItem(category)}
        className="w-full py-3 border-2 border-dashed border-brand-shadow rounded-2xl text-[10px] font-black text-brand-secondary/60 active:scale-95 transition-all"
      >
        <FontAwesomeIcon icon={faPlus} className="mr-1" /> 新增項目
      </button>
    </div>
  );

  return (
    <div className="px-6 space-y-8 pb-10">
      {renderSection('行李清單', faSuitcase, 'packing')}
      {renderSection('待辦事項', faListUl, 'todo')}
      {renderSection('購物清單', faShoppingBasket, 'shopping')}
    </div>
  );
};

export default PlanningPage;