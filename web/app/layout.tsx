import "./globals.css";
export const metadata={title:"مدرسة بي ثيؤريموس للشمامسه"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header style={{position:"sticky",top:0,zIndex:10,backdropFilter:"blur(10px)",background:"rgba(7,11,24,.75)",borderBottom:"1px solid rgba(255,255,255,.10)"}}>
          <div style={{maxWidth:1120,margin:"0 auto",padding:22,display:"flex",justifyContent:"space-between",gap:14,flexWrap:"wrap",alignItems:"center"}}>
            <div>
              <h1 style={{margin:0,fontSize:"clamp(22px,2.8vw,34px)"}}>مدرسة بي ثيؤريموس للشمامسه</h1>
              <div style={{fontSize:12,opacity:.8}}>تصميم وانشاء افرام كرم</div>
            </div>
            <nav style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <a className="pill" href="/">الرئيسية</a>
              <a className="pill" href="/#categories">الكاتيجوري</a>
            </nav>
          </div>
        </header>
        <main style={{maxWidth:1120,margin:"0 auto",padding:22}}>{children}</main>
      </body>
    </html>
  );
}