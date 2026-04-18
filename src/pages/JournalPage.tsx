import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCamera, faHeart, faComment, faShare } from '@fortawesome/free-solid-svg-icons'

const JournalPage = () => {
  // 假資料：模擬日誌貼文
  const posts = [
    {
      id: 1,
      author: "小白",
      avatar: "🐶",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop",
      title: "京都的午後 🍵",
      content: "今天在清水寺附近喝到了超好喝的抹茶，陽光灑下來的感覺真好。",
      date: "2024.10.21"
    },
    {
      id: 2,
      author: "小明",
      avatar: "🐱",
      image: "https://images.unsplash.com/photo-1540959733332-e94e270b4d42?w=800&auto=format&fit=crop",
      title: "東京鐵塔！🗼",
      content: "不管看幾次都不會膩的紅塔，夜晚更有魅力。",
      date: "2024.10.20"
    }
  ];

  return (
    <div className="px-6 space-y-8 pb-10">
      
      {/* 1. 頂部上傳區按鈕 */}
      <section className="ac-card flex items-center justify-between !bg-brand-secondary/10 !border-dashed border-brand-secondary/40">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-brand-secondary text-xl">
            <FontAwesomeIcon icon={faCamera} />
          </div>
          <p className="font-black text-sm text-brand-secondary">分享今天的冒險...</p>
        </div>
      </section>

      {/* 2. 貼文列表 */}
      <div className="space-y-10">
        {posts.map((post) => (
          <article key={post.id} className="ac-card !p-0 overflow-hidden group">
            {/* 貼文頭部 */}
            <div className="flex items-center gap-3 p-4">
              <div className="w-10 h-10 bg-brand-bg rounded-full flex items-center justify-center text-xl border-2 border-brand-shadow">
                {post.avatar}
              </div>
              <div>
                <h3 className="font-black text-sm">{post.author}</h3>
                <p className="text-[10px] font-bold opacity-40">{post.date}</p>
              </div>
            </div>

            {/* 貼文圖片 */}
            <div className="aspect-square w-full overflow-hidden bg-brand-bg">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* 貼文內容 */}
            <div className="p-5 space-y-2">
              <div className="flex gap-4 mb-2 text-brand-secondary">
                <FontAwesomeIcon icon={faHeart} className="hover:text-pink-500 cursor-pointer" />
                <FontAwesomeIcon icon={faComment} />
                <FontAwesomeIcon icon={faShare} />
              </div>
              <h4 className="font-black text-lg">{post.title}</h4>
              <p className="text-sm leading-relaxed opacity-70 font-medium">
                {post.content}
              </p>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
};

export default JournalPage;