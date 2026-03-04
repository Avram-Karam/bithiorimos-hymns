import { loadData, flatten, norm } from "./lib/data";
export default async function Page({searchParams}:{searchParams?:{q?:string}}){
  const data=await loadData();
  const q=searchParams?.q??"";
  const all=flatten(data);
  const nq=norm(q);
  const results=nq?all.filter(h=>norm([h.title,h.title_coptic??"",...(h.tags??[]),h.category_name??"",h.section_name??""].join(" ")).includes(nq)).slice(0,80):[];
  const cats=[...data.categories].sort((a,b)=>(a.order??999)-(b.order??999));
  return (
    <>
      <section className="hero-card">
        <div className="badge">📚 مكتبة الألحان</div>
        <h2 style={{margin:"10px 0 6px"}}>ابحث وتصفّح حسب المناسبة والطقس</h2>
        <div className="small">روابط مرجعية من مكتبة الألحان (بدون نسخ النص/الصوت داخل الموقع).</div>
        <form className="search" action="/" method="get" style={{marginTop:14}}>
          <input name="q" defaultValue={q} placeholder="ابحث باسم اللحن..." />
          <button className="btn" type="submit">بحث</button>
          <a className="btn secondary" href="/">مسح</a>
        </form>

        {nq?(
          <div style={{marginTop:14}}>
            <div className="section-title"><h2>نتائج البحث</h2><div className="small">{results.length} نتيجة</div></div>
            <table className="table">
              <thead><tr><th>اللحن</th><th style={{width:180}}>المصدر</th></tr></thead>
              <tbody>
                {results.map(h=>(
                  <tr key={h.id}>
                    <td>
                      <a href={`/h/${encodeURIComponent(h.id)}`} style={{fontWeight:800,color:"var(--accent)"}}>{h.title}</a>
                      {h.title_coptic?<div className="small" style={{marginTop:4}}>{h.title_coptic}</div>:null}
                      <div className="small" style={{marginTop:6}}>{h.category_name} · {h.section_name}</div>
                    </td>
                    <td><a className="pill" href={h.source_url} target="_blank" rel="noreferrer">فتح المرجع</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ):null}

        <div className="section-title" id="categories"><h2>المناسبات والأعياد</h2><div className="small">اضغط على كاتيجوري</div></div>
        <div className="cards">
          {cats.map(c=>{
            const count=(c.sections||[]).reduce((a,s)=>a+(s.hymns?.length||0),0);
            const secCount=(c.sections||[]).length;
            return (
              <a className="card" href={`/c/${encodeURIComponent(c.id)}`} key={c.id}>
                <h3 style={{margin:"0 0 8px"}}>{c.name}</h3>
                <div className="meta">الأقسام: <b>{secCount}</b> · الألحان: <b>{count}</b></div>
              </a>
            );
          })}
        </div>

        <div className="footer">© {new Date().getFullYear()} — مدرسة بي ثيؤريموس للشمامسه · تصميم وانشاء افرام كرم</div>
      </section>
    </>
  );
}