import { loadData, flatten } from "../../lib/data";
export default async function HymnPage({params}:{params:{id:string}}){
  const data=await loadData();
  const all=flatten(data);
  const h=all.find(x=>x.id===params.id);
  if(!h){
    return <div className="hero-card"><a className="pill" href="/">⬅ رجوع</a><div className="note">اللحن غير موجود</div></div>;
  }
  return (
    <div className="hero-card">
      <div className="section-title">
        <h2>{h.title}</h2>
        <a className="pill" href={`/c/${encodeURIComponent(h.category_id||"")}`}>⬅ رجوع</a>
      </div>
      {h.title_coptic?<div className="badge" style={{marginBottom:10}}>{h.title_coptic}</div>:null}
      <div className="note">
        <div><b>المناسبة:</b> {h.category_name}</div>
        <div><b>القسم:</b> {h.section_name}</div>
        <div style={{marginTop:10,display:"flex",gap:10,flexWrap:"wrap"}}>
          <a className="btn" href={h.source_url} target="_blank" rel="noreferrer">فتح صفحة اللحن في المرجع</a>
        </div>
      </div>
      <div className="footer">© {new Date().getFullYear()} — مدرسة بي ثيؤريموس للشمامسه · تصميم وانشاء افرام كرم</div>
    </div>
  );
}