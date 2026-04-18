import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUserPlus, faCrown, faCommentDots } from '@fortawesome/free-solid-svg-icons'

const MembersPage = () => {
  const members = [
    { id: 1, name: '小白', role: '團長', avatar: '🐶', bio: '負責找路跟拍照' },
    { id: 2, name: '小明', role: '成員', avatar: '🐱', bio: '負責吃跟睡覺' },
    { id: 3, name: '阿花', role: '成員', avatar: '🐰', bio: '專業日幣翻譯官' },
  ];

  return (
    <div className="px-6 space-y-6 pb-10">
      <div className="flex justify-between items-center px-1">
        <h2 className="font-black text-2xl text-brand-text">旅伴成員</h2>
        <button className="bg-white border-2 border-brand-shadow w-10 h-10 rounded-full flex items-center justify-center text-brand-primary shadow-sm active:scale-90 transition-transform">
          <FontAwesomeIcon icon={faUserPlus} />
        </button>
      </div>

      <div className="grid gap-4">
        {members.map(member => (
          <div key={member.id} className="ac-card flex items-center gap-5 relative overflow-hidden group">
            {/* 背景裝飾 */}
            <div className="absolute -right-2 -bottom-2 text-6xl opacity-5 group-hover:scale-110 transition-transform">
              {member.avatar}
            </div>

            <div className="w-20 h-20 bg-brand-bg rounded-[1.5rem] border-2 border-brand-shadow flex items-center justify-center text-4xl shadow-inner relative">
              {member.avatar}
              {member.role === '團長' && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full border-2 border-white flex items-center justify-center text-xs shadow-sm">
                  <FontAwesomeIcon icon={faCrown} className="text-white" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-lg text-brand-text">{member.name}</h3>
                <span className="text-[10px] font-black bg-brand-secondary/10 text-brand-secondary px-2 py-0.5 rounded-full uppercase">
                  {member.role}
                </span>
              </div>
              <p className="text-xs font-bold opacity-40 mt-1">{member.bio}</p>
              <button className="mt-3 text-[10px] font-black text-brand-primary flex items-center gap-1">
                <FontAwesomeIcon icon={faCommentDots} /> 發送訊息
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 邀請區塊 */}
      <div className="ac-card bg-brand-secondary text-white !border-none text-center p-8">
        <h3 className="font-black text-lg mb-2">想邀請更多人？</h3>
        <p className="text-xs opacity-80 mb-5 leading-relaxed font-bold">分享專屬邀請碼，讓旅伴一起加入規劃吧！</p>
        <button className="w-full bg-white text-brand-secondary py-3 rounded-full font-black text-sm shadow-ac active:translate-y-1 transition-all">
          複製邀請連結
        </button>
      </div>
    </div>
  );
};

export default MembersPage;
