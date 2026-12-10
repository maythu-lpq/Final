import json,glob,re
ids=json.load(open('tools/i18n/ids.json'))
full,seg,word={},{},{}
norm=lambda s: re.sub(r'\s+',' ',s).strip()
bad=[]
for fn in sorted(glob.glob('tools/i18n/zh_*.txt')):
    for ln in open(fn,encoding='utf-8'):
        ln=ln.rstrip('\n')
        if not ln.strip() or ln.startswith('#'): continue
        parts=ln.split('\t')
        if parts[0]=='W':
            if len(parts)!=3: bad.append((fn,ln)); continue
            word[norm(parts[1])]=parts[2]; continue
        if parts[0]=='S':   # explicit segment (replaced inside a bigger block)
            seg[norm(parts[1])]=parts[2]; continue
        if parts[0]=='F':   # explicit full key
            full[norm(parts[1])]=parts[2]; continue
        if len(parts)!=2 or parts[0] not in ids: bad.append((fn,ln[:80])); continue
        t,k=ids[parts[0]]; zh=parts[1]
        if t=='b': full[k]=zh
        elif t=='w': word[k]=zh
        else:
            if len(k)>=16 and ' ' in k: seg[k]=zh
            else: word[k]=zh
rules=[
 [r"Question (\d+) of (\d+)", "第 $1 題 / 共 $2 題"],
 [r"Step (\d+)/(\d+)", "第 $1/$2 步"],
 [r"\(Total questions: (\d+)\)", "（共 $1 題）"],
 [r"/ (\d+) answered", "/ $1 題已作答"],
 [r"Score:", "得分："],
 [r"Step (\d+) / (\d+)", "第 $1 / $2 步"],
 [r"Slide (\d+) / (\d+)", "第 $1 / $2 張"],
 [r"Dominant Mechanism:", "主要反應機構："],
 [r"This is not in the wiki yet\. Suggested: add it to", "wiki 裡還沒有這個內容。建議加到"],
 [r"✅ Nice! (\d+) more arrows? in this step\.", "✅ 很好！這一步還有 $1 個箭頭。"],
 [r"✏️ Draw <b>(\d+)</b> curved arrows? for this step\. Start where the electrons are \(lone pair or bond\), end where they go\.", "✏️ 這一步要畫 <b>$1</b> 個彎箭頭。從電子所在的地方（孤對電子或鍵）開始，結束在電子要去的地方。"],
 [r"Knowledge base active \((\d+) chunks indexed\)", "知識庫已啟用（已索引 $1 個段落）"],
 [r"answered in (\d+) s", "$1 秒完成作答"],
 [r"(\d+) pts", "$1 分"],
 [r"Jump to Slide (\d+)", "跳到第 $1 張"],
]
open('assets/i18n-zh.js','w',encoding='utf-8').write(
 "/* 繁體中文 dictionary for assets/i18n.js — built by scripts/i18n_build.py from the translation tables. */\nwindow.I18N_ZH = "+json.dumps({"full":full,"seg":seg,"word":word,"rules":rules},ensure_ascii=False,separators=(',',':'))+";\n")
print('full',len(full),'seg',len(seg),'word',len(word),'bad',len(bad))
for b in bad[:20]: print('BAD',b)
