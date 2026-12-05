"""상업판 시험 — 내려주는 글(파일·화면 글자)에 운영자 회사·사람 이름이 없는지.

실행: python _test/test_no_operator_names.py
1) 로컬 서버로 내려주는 모든 글 파일(html·js·json·css·md·txt·webmanifest)을 HTTP 로 받아 이름을 찾는다(_test/·.git 은 제외 — 시험 자체).
2) 런처·v6·v7·v8 을 브라우저로 열어 화면에 보이는 글(innerText)과 제목·메타 글에서도 찾는다.
"""
import os, re, sys, time, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _serve_helper as H

# 시험 파일 자체에 이름이 그대로 적히지 않게 조각으로 만든다
_PARTS = [r'AP\s?Wor' + 'ks', r'AP\s?Glo' + 'bal', r'PRI' + r'ME\s?Holdings', 'PRIME' + ' UI',
          '원병' + '석', '병석' + '님', r'apwor' + 'ks', r'apglo' + 'bal', r'@gm' + r'ail\.com', r'@na' + r'ver\.com']
PAT = re.compile('|'.join(_PARTS), re.I)
TEXT_EXT = {'.html', '.js', '.json', '.css', '.md', '.txt', '.webmanifest', '.svg'}


def main():
    root = H.ROOT
    srv, base = H.start()
    hits, n = [], 0
    for dp, dns, fns in os.walk(root):
        dns[:] = [d for d in dns if d not in ('.git', '_test', 'node_modules', '.claude')]
        for fn in fns:
            if os.path.splitext(fn)[1].lower() not in TEXT_EXT:
                continue
            rel = os.path.relpath(os.path.join(dp, fn), root).replace('\\', '/')
            url = base + '/' + urllib.parse.quote(rel)
            body = urllib.request.urlopen(url).read().decode('utf-8', 'replace')
            n += 1
            for m in PAT.finditer(body):
                line = body.count('\n', 0, m.start()) + 1
                hits.append(f'{rel}:{line} {m.group(0)!r}')

    from playwright.sync_api import sync_playwright
    pages = ['index.html', 'korean-rpg-v6.html', 'korean-rpg-v7.html', 'korean-rpg-v8.html']
    with sync_playwright() as p:
        b = p.chromium.launch()
        for pg_name in pages:
            pg = b.new_page()
            pg.goto(f'{base}/{pg_name}', wait_until='load'); time.sleep(2)
            txt = pg.evaluate("()=>document.title+'\\n'+[...document.querySelectorAll('meta')].map(m=>m.content||'').join('\\n')+'\\n'+document.body.innerText")
            for m in PAT.finditer(txt):
                hits.append(f'[화면] {pg_name} {m.group(0)!r}')
            pg.close()
        b.close()
    srv.shutdown()
    print(f'글 파일 {n}개 + 화면 {len(pages)}개 확인 · 이름 발견 {len(hits)}건')
    for h in hits[:50]:
        print('  ✗', h)
    sys.exit(1 if hits or n < 50 else 0)


if __name__ == '__main__':
    import urllib.parse
    main()
