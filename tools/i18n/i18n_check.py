import asyncio,json,sys,re
from playwright.async_api import async_playwright
B="http://localhost:8766/"
PAGES=sys.argv[1:] or ["index.html","slides/index.html"]+["pages/"+p+".html" for p in ["sn1","sn2","e1","e2","electrophilic-addition","syn-addition","anti-addition","oxidative-cleavage","polymerization-metathesis","alkynes","alcohols","predictor","quiz","compare","chat","arrow-game","problems"]]
LEFT="""() => { const out=[]; const I=window.OCHEM_I18N; const c=I.collect(); 
  const bad=s=>{ const t=s.replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' '); if(/[\\u4e00-\\u9fff]/.test(t)) return false; return (t.match(/\\b[A-Za-z]{3,}\\b/g)||[]).filter(w=>!/^(SN|HBr|HCl|NaOH|KOH|THF|DMSO|DMF|NBS|LDA|DBU|KMnO|OsO|Grubbs|Schrock|Wade|Lindlar|Wiki|wiki|Rate|substrate|base|nucleophile|Nu|Play|Gemini|Claude|AI|GitHub|API|md|pdf|raw|code)$/.test(w)).length>=2; };
  c.blocks.filter(bad).forEach(b=>out.push(b)); c.words.filter(w=>w!==I.norm(document.__enTitle||'')).filter(bad).forEach(w=>out.push('W:'+w)); if(bad(document.title)) out.push('TITLE:'+document.title); return [...new Set(out)]; }"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={"width":1300,"height":900})
        await ctx.add_init_script("localStorage.setItem('ochem_lang','zh')")
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        allleft={}
        for u in PAGES:
            await pg.goto(B+u); await pg.wait_for_timeout(1300)
            for sel in [".tw-fab",".menu-btn"]:
                try: await pg.click(sel,timeout=700); await pg.wait_for_timeout(250)
                except Exception: pass
            try: await pg.keyboard.press("Escape")
            except Exception: pass
            if u.endswith("quiz.html"):
                btns=pg.locator(".quiz-option, .option-btn, button[onclick*=handleQuizAnswer]")
                n=await btns.count()
                for i in range(0,min(n,240),4):
                    try: await btns.nth(i).click(timeout=300)
                    except Exception: pass
                await pg.wait_for_timeout(400)
            if u.endswith("problems.html"):
                for sid in ["8-46","8-50","8-56","9-33","9-34","9-36"]:
                    await pg.evaluate(f"location.hash='{sid}'"); await pg.wait_for_timeout(400)
                    try: await pg.locator(".sp-opt").first.click(timeout=500); await pg.wait_for_timeout(300)
                    except Exception: pass
                    left=await pg.evaluate(LEFT)
                    for x in left: allleft.setdefault(x,u+"#"+sid)
            if u.endswith("predictor.html"):
                for sub in ["methyl","primary","tertiary"]:
                    for rg in ["strong_base_bulky","weak_nuc_weak_base","strong_nuc_weak_base"]:
                        await pg.select_option("#substrate-select",sub) if await pg.locator("#substrate-select").count() else None
                        try: await pg.select_option("#reagent-select",rg)
                        except Exception: pass
                        await pg.wait_for_timeout(150)
                        for x in await pg.evaluate(LEFT): allleft.setdefault(x,u)
            if u.endswith("compare.html"):
                for a,c in [("alkynes","alcohols"),("sn1","oxidative-cleavage"),("polymerization-metathesis","anti-addition"),("electrophilic-addition","syn-addition")]:
                    await pg.select_option("#mech-1-select",a); await pg.select_option("#mech-2-select",c); await pg.wait_for_timeout(300)
                    for x in await pg.evaluate(LEFT): allleft.setdefault(x,u)
            if u.endswith("chat.html"):
                for q in ["什麼是碳陽離子？","格任亞試劑和酯反應會怎樣？","Lindlar 催化劑的作用","SN2 和 E2 怎麼判斷"]:
                    await pg.fill("#chat-input",q); await pg.press("#chat-input","Enter"); await pg.wait_for_timeout(900)
                    t=await pg.locator(".chat-bot").last.inner_text(); print("CHAT",q,"→",t[:110].replace("\n"," / "))
            for x in await pg.evaluate(LEFT): allleft.setdefault(x,u)
        await b.close()
    json.dump(allleft,open("/tmp/i18n_left.json","w"),ensure_ascii=False,indent=0)
    from collections import Counter
    print("errors",errs); print("untranslated",len(allleft), Counter(allleft.values()).most_common())
asyncio.run(main())
