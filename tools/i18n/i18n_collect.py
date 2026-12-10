import asyncio,json
from playwright.async_api import async_playwright
B="http://localhost:8766/"
PAGES=["index.html","slides/index.html"]+["pages/"+p+".html" for p in ["sn1","sn2","e1","e2","electrophilic-addition","syn-addition","anti-addition","oxidative-cleavage","polymerization-metathesis","alkynes","alcohols","predictor","quiz","compare","chat","arrow-game","problems"]]
DATA_JS="""() => {
 const S=window.OCHEM_I18N.serialize, out=[];
 const add=(s,src)=>{ if(typeof s==='string' && /[A-Za-z]{2,}/.test(s)) out.push([S(s),src]); };
 for (const [id,sc] of Object.entries(window.MECH2D_SCENES||{})) { add(sc.title,'mech2d'); (sc.frames||[]).forEach(f=>add(f.caption,'mech2d')); }
 for (const [id,sc] of Object.entries(window.MOL3D_SCENES||{})) { add(sc.title,'mol3d'); (sc.frames||[]).forEach(f=>add(f.caption,'mol3d')); (sc.legend||[]).forEach(l=>add(l[1],'mol3d-legend')); }
 for (const [id,sc] of Object.entries(window.ARROW_EXTRA||{})) { add(sc.title,'game'); add(sc.ask,'game'); add(sc.level,'game'); (sc.frames||[]).forEach(f=>add(f.caption,'game')); }
 (window.STUDY_PROBLEMS||[]).forEach(st=>{ add(st.task,'prob'); add(st.title,'prob'); st.parts.forEach(p=>{ add(p.why,'prob'); add(p.intermediate,'prob'); (p.reagents||[]).forEach(r=>add(r,'prob-reag'));
   if(st.mode) p.options.forEach(o=>add(o[0],'prob-opt')); add(p.startName,'prob-name'); add(p.targetName,'prob-name'); p.options.forEach(o=>{ if(!st.mode) add(o[1],'prob-name'); }); }); });
 return out; }"""
async def main():
    res={"blocks":{},"words":{},"data":{}}
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1300,"height":900})
        for u in PAGES:
            await pg.goto(B+u); await pg.wait_for_timeout(900)
            # open tutor widget + side menu so their text is in the DOM
            for sel in [".tw-fab",".menu-btn"]:
                try: await pg.click(sel,timeout=800); await pg.wait_for_timeout(200)
                except Exception: pass
            c=await pg.evaluate("()=>window.OCHEM_I18N.collect()")
            for x in c["blocks"]: res["blocks"].setdefault(x,u)
            for x in c["words"]: res["words"].setdefault(x,u)
            if u.endswith("problems.html") or u.endswith("arrow-game.html") or u.endswith("sn1.html") or u.endswith("alkynes.html"):
                for s,src in await pg.evaluate(DATA_JS): res["data"].setdefault(s,src)
            if u.endswith("quiz.html"):
                q=await pg.evaluate("""()=>fetch('../data/questions.json').then(r=>r.json()).then(qs=>qs.flatMap(q=>[q.question,...q.options,q.explanation].map(s=>window.OCHEM_I18N.serialize(String(s)))))""")
                for s in q: res["data"].setdefault(s,"quiz")
            if u.endswith("compare.html") or u.endswith("predictor.html"):
                m=await pg.evaluate("""()=>fetch('../data/mechanisms.json').then(r=>r.json()).then(ms=>ms.flatMap(m=>Object.entries(m).filter(([k])=>!['id','source','url'].includes(k)).map(([k,v])=>window.OCHEM_I18N.serialize(String(v)))))""")
                for s in m: res["data"].setdefault(s,"mech-json")
        await b.close()
    json.dump(res,open("/tmp/i18n_src.json","w"),ensure_ascii=False,indent=0)
    import re
    hw=lambda s: re.search(r"[A-Za-z]{2,}",s)
    for k in res: print(k,len([x for x in res[k] if hw(x)]), sum(len(x) for x in res[k]))
asyncio.run(main())
