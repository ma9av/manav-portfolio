import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto(url)
    page.wait_for_timeout(2500)
    total = page.evaluate("document.documentElement.scrollHeight - innerHeight")
    for frac in (0, 0.1, 0.25, 0.5, 0.75, 1):
        page.evaluate(f"window.scrollTo(0,{int(total*frac)})")
        page.wait_for_timeout(1200)
        off = page.evaluate("getComputedStyle(document.querySelector('svg[class*=_squiggle] path')).strokeDashoffset")
        page.screenshot(path=f".ui-loop/sq_{int(frac*100)}.png", clip={"x": 1400, "y": 60, "width": 40, "height": 780})
        # count inked rows in the strip
        print(frac, "scrollY", int(total*frac), "dashoffset", off)
    ctx.close()
    b.close()
