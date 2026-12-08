import sys
from playwright.sync_api import sync_playwright

url = "http://localhost:3100"
out = sys.argv[1]
sizes = [(1440, 900), (1100, 800), (1000, 800), (390, 844)]
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in sizes:
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
        page = ctx.new_page()
        page.goto(url)
        page.wait_for_timeout(600)
        page.screenshot(path=f"{out}/fold_{w}.png")
        page.screenshot(path=f"{out}/full_{w}.png", full_page=True)
        m = page.evaluate("""() => {
          const r = s => { const e = document.querySelector(s); if(!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top+scrollY), Math.round(b.width), Math.round(b.height)]; };
          const h1 = document.querySelector('h1');
          const range = document.createRange(); range.selectNodeContents(h1);
          const t = range.getBoundingClientRect();
          return { h1text: [Math.round(t.left), Math.round(t.right)], h1font: getComputedStyle(h1).fontSize, hero: r('section'), overflowX: document.documentElement.scrollWidth - innerWidth };
        }""")
        art = page.evaluate("""() => { const s = document.querySelector('svg[viewBox="0 0 320 280"]'); const b = s.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top+scrollY), Math.round(b.width), Math.round(b.height)]; }""")
        print(w, m, "art", art)
        ctx.close()
    b.close()
