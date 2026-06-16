export default function Footer() {
  return (
    <footer className="bg-[#1C1B1A] text-[#A6A29A] pt-20 pb-12 px-6 md:px-12 text-xs tracking-wider">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-4">
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-white font-medium">NEWSLETTER</h4>
          <p className="text-[11px] text-neutral-400">Subscribe to get updates on luxury craft collections.</p>
          <div className="flex border-b border-neutral-600 pb-1">
            <input 
              type="email" 
              placeholder="YOUR E-MAIL" 
              className="bg-transparent border-none text-white placeholder-neutral-600 focus:outline-none w-full text-xs tracking-widest uppercase"
            />
            <button className="text-white text-[10px] tracking-widest uppercase ml-2 hover:opacity-60">SUBSCRIBE</button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-white font-medium">CONTACT</h4>
          <p>T. 070. 8129. 1111</p>
          <p>E. contact@eastern-edition.com</p>
        </div>

        <div className="space-y-3">
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-white font-medium">PRODUCTS</h4>
          <div className="grid grid-cols-2 gap-2 text-neutral-400">
            <a href="#" className="hover:text-white transition">Lounge</a>
            <a href="#" className="hover:text-white transition">Dining</a>
            <a href="#" className="hover:text-white transition">Office</a>
            <a href="#" className="hover:text-white transition">Bed Room</a>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-[11px] tracking-[0.25em] uppercase text-white font-medium">CLIENT SERVICE</h4>
          <p className="hover:text-white cursor-pointer">FAQ</p>
          <p className="hover:text-white cursor-pointer">Location</p>
          <p className="hover:text-white cursor-pointer">Privacy Policy</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between text-[10px] text-neutral-500 space-y-4 md:space-y-0">
        <div>COMPANY: Eastern Edition Co., Ltd. | OWNER: Daesun Im | ADDRESS: 17, Eonju-ro 133-gil, Gangnam-gu, Seoul, KR</div>
        <div>ⓒ EASTERNEDITION All rights reserved.</div>
      </div>
    </footer>
  );
}