"""상업판 시험 — 모든 에피소드 화면이 빈 화면이 아닌지, 콘솔 오류가 없는지.

실행: python _test/test_commercial_episodes.py   (Playwright 크로미움 필요, v8 은 unpkg three.js 필요)
- v8: EP.1·EP.2 의 씬을 하나씩 (?debug=1 의 window.v8 로) 띄워 본다 + 타이틀에서 EP.1/EP.2 단추를 실제로 눌러 첫 화면을 본다.
- v7: 새 게임 → 챕터 선택 흐름으로 들어간 뒤 23개 지역(에피소드 1-1 ~ 4-3)을 하나씩 연다. 에피소드 배너도 본다.
- 런처 index.html·v6 도 연다.
판정: 화면 사진의 밝기 표준편차가 기준보다 크고(빈 화면 아님), 오류 상자가 안 보이며, 페이지 오류·콘솔 error·HTTP 4xx/5xx 가 없다.
"""
import os, sys, time
from io import BytesIO

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _serve_helper as H
from playwright.sync_api import sync_playwright
from PIL import Image, ImageStat

MIN_STD = 22.0          # 고치기 전 빈 시네마틱(검은 바탕+글 한 줄)은 16~19 였다
IGNORE = ('AudioContext',)
fails, passes = [], 0


def std_of(png):
    return ImageStat.Stat(Image.open(BytesIO(png)).convert('L')).stddev[0]


def watch(pg):
    errs = []
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)[:200]))
    pg.on('console', lambda m: errs.append('console: ' + m.text[:200])
          if m.type == 'error' and not any(k in m.text for k in IGNORE) else None)
    pg.on('response', lambda r: errs.append(f'HTTP {r.status} {r.url}') if r.status >= 400 else None)
    return errs


def check(name, pg, errs, min_std=MIN_STD, error_box='#v8-error'):
    global passes
    png = pg.screenshot()
    sd = std_of(png)
    box_visible = pg.evaluate("sel=>{const e=document.querySelector(sel);"
                              "return !!e && getComputedStyle(e).display!=='none' && e.classList.contains('v8-visible')}", error_box)
    bad = []
    if sd < min_std:
        bad.append(f'빈 화면 의심(std={sd:.1f})')
    if box_visible:
        bad.append('오류 상자 보임')
    if errs:
        bad.append('; '.join(errs[:3]))
    if bad:
        fails.append(f'{name}: ' + ' / '.join(bad))
        print('FAIL', name, bad, flush=True)
    else:
        passes += 1
        print('PASS', name, f'std={sd:.1f}', flush=True)


def v8_ready(pg, base):
    pg.goto(base + '/korean-rpg-v8.html?debug=1', wait_until='load')
    pg.wait_for_function('()=>window.v8 && window.v8.DATA', timeout=90000)


def main():
    srv, base = H.start()
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': 1280, 'height': 800})

        # --- 런처·v6 ---
        for page in ('index.html', 'korean-rpg-v6.html'):
            pg = ctx.new_page(); errs = watch(pg)
            pg.goto(f'{base}/{page}', wait_until='load'); time.sleep(1.5)
            # 런처·타이틀은 원래 어두운 화면이라 밝기 기준을 낮추고 글이 실제로 보이는지 함께 본다
            if len(pg.evaluate('()=>document.body.innerText.trim()')) < 50:
                fails.append(f'{page}: 화면 글이 거의 없음')
            check(page, pg, errs, min_std=8.0)
            pg.close()

        # --- v8 씬 하나씩 ---
        pg = ctx.new_page(); v8_ready(pg, base)
        scenes = pg.evaluate("()=>{const r=[];for(const ep of ['story_ep1','story_ep2']){"
                             "const s=v8.DATA[ep]; if(s) s.scenes.forEach((x,i)=>r.push([ep,i,x.id,x.type]));}return r}")
        pg.close()
        if len(scenes) < 10:
            fails.append(f'v8 씬 수가 너무 적음: {len(scenes)}')
        for ep, i, sid, typ in scenes:
            pg = ctx.new_page(); errs = watch(pg); v8_ready(pg, base)
            pg.evaluate("([ep,i])=>{const s=v8.DATA[ep].scenes[i]; v8.DATA.story_ep1={scenes:[s]}; v8.startEpisode('ep1');}", [ep, i])
            time.sleep(5)
            check(f'v8 {ep} #{i} {sid}({typ})', pg, errs)
            pg.close()

        # --- v8 실제 단추 흐름: 타이틀 → EP.1 / EP.2 첫 화면 ---
        for act in ('ep1', 'ep2'):
            pg = ctx.new_page(); errs = watch(pg)
            pg.goto(base + '/korean-rpg-v8.html', wait_until='load')
            pg.wait_for_selector(f'button[data-action="{act}"]', state='visible', timeout=90000)
            time.sleep(1)
            pg.click(f'button[data-action="{act}"]'); time.sleep(3)
            check(f'v8 타이틀→{act} 첫 화면', pg, errs)
            pg.close()

        # --- v7 지역(에피소드) 전부 ---
        pg = ctx.new_page(); pg.goto(base + '/korean-rpg-v7.html', wait_until='load')
        stages = pg.evaluate("()=>STAGES.map((s,i)=>[i,s.id,s.name,s._ep.ep+'-'+s._ep.sub,"
                             "s.ch2Init?2:s.ch3Init?3:s.ch4Init?4:0])")
        pg.close()
        if len(stages) < 20:
            fails.append(f'v7 지역 수가 너무 적음: {len(stages)}')
        ch = 1
        for i, sid, name, ep, chi in stages:
            if chi:
                ch = chi
            pg = ctx.new_page(); errs = watch(pg)
            pg.goto(base + '/korean-rpg-v7.html', wait_until='load')
            pg.evaluate("()=>['1','2','3'].forEach(n=>localStorage.setItem('krpg7_ch'+n+'_cleared','true'))")
            time.sleep(1)
            pg.click('button[aria-label="새 게임"]'); time.sleep(0.4)
            pg.evaluate("ch=>selectChapter(ch)", ch); time.sleep(0.8)
            pg.evaluate("i=>{showEpBanner(STAGES[i]._ep,()=>{})}", i); time.sleep(0.6)
            txt = pg.evaluate("()=>document.querySelector('#episode-banner .ep-title').textContent.trim()")
            if not txt:
                fails.append(f'v7 {sid} 에피소드 배너 제목 비어 있음')
            pg.evaluate("i=>{document.getElementById('episode-banner').classList.remove('on'); startArea(i);"
                        "if(G.mode==='dialogue'){ $('dlg').style.display='none'; G.mode='map'; }}", i)
            time.sleep(1.2)
            check(f'v7 {sid} {name} (에피소드 {ep})', pg, errs, error_box='#__none__')
            pg.close()
        b.close()
    srv.shutdown()
    print(f'\n통과 {passes} · 실패 {len(fails)}')
    for f in fails:
        print('  ✗', f)
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()
