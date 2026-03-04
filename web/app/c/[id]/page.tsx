import { loadData } from "../../lib/data";
export default async function CategoryPage({params}:{params:{id:string}}){
  const data=await loadData();
  const cat=(data.categories||[]).find((c:any)=>c.id===params.id);
  if(!cat){
    return <div className="hero-card"><a className="pill" href="/">⬅ رجوع</a><div className="note">الكاتيجوري غير موجودة</div></div>;
  }
  return (
    <div className="hero-card">
      <div className="section-title">
        <h2>{cat.name}</h2>
        <a className="pill" href="/">⬅ رجوع</a>
      </div>
      {(cat.sections||[]).map((sec:any)=>(
        <div key={sec.id} style={{marginTop:14}}>
          <div className="section-title"><h2>{sec.name}</h2><div className="small">الألحان: {sec.hymns?.length||0}</div></div>
          {(sec.hymns||[]).length?(
            <table className="table">
              <thead><tr><th>اللحن</th><th style={{width:180}}>المصدر</th></tr></thead>
              <tbody>
                {sec.hymns.map((h:any)=>(
                  <tr key={h.id}>
                    <td>
                      <a href={`/h/${encodeURIComponent(h.id)}`} style={{fontWeight:800,color:"var(--accent)"}}>{h.title}</a>
                      {h.title_coptic?<div className="small" style={{marginTop:4}}>{h.title_coptic}</div>:null}
                    </td>
                    <td><a className="pill" href={h.source_url} target="_blank" rel="noreferrer">فتح المرجع</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ):<div className="note">لا توجد ألحان هنا بعد</div>}
        </div>
      ))}
      <div className="footer">© {new Date().getFullYear()} — مدرسة بي ثيؤريموس للشمامسه · تصميم وانشاء افرام كرم</div>
    </div>
  );
}