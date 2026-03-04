export type Hymn={id:string;title:string;title_coptic?:string;tags?:string[];source_url:string;category_id?:string;category_name?:string;section_id?:string;section_name?:string};
export type HymnsData={meta:any;categories:any[]};
export async function loadData():Promise<HymnsData>{
  const res=await fetch("/hymns.json",{cache:"no-store"});
  if(!res.ok) throw new Error("تعذر تحميل بيانات الألحان");
  return await res.json();
}
export function flatten(data:HymnsData):Hymn[]{
  const out:Hymn[]=[];
  for(const c of data.categories||[]){
    for(const s of c.sections||[]){
      for(const h of s.hymns||[]){
        out.push({...h,category_id:c.id,category_name:c.name,section_id:s.id,section_name:s.name});
      }
    }
  }
  return out;
}
export function norm(s:string){
  return (s||"").toLowerCase().replace(/[إأآا]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g,"").replace(/[^\p{L}\p{N}\s]+/gu," ").replace(/\s+/g," ").trim();
}