import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch()
    # anchor accuracy after menu link
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto("http://localhost:3100")
    page.wait_for_timeout(2500)
    for target in ["Experience", "Stack", "Contact"]:
        page.evaluate("window.scrollTo(0,0)"); page.wait_for_timeout(500)
        page.locator("nav button[aria-controls=mobile-menu]").tap(); page.wait_for_timeout(800)
        page.locator("#mobile-menu a", has_text=target).tap()
        for t in (500, 1500, 3000):
            page.wait_for_timeout(t if t == 500 else 1000)
            print(target, t, page.evaluate(f"Math.round(document.getElementById('{target.lower()}').getBoundingClientRect().top)"), page.evaluate("Math.round(scrollY)"))
    ctx.close()

    # dev server (strict mode) console check
    for url in sys.argv[1:]:
        ctx = b.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        msgs = []
        page.on("console", lambda m: msgs.append(f"{m.type}: {m.text[:200]}") if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: msgs.append("pageerror " + str(e)[:200]))
        page.goto(url)
        page.wait_for_timeout(3000)
        page.mouse.move(1300, 200); page.mouse.move(1350, 260)
        page.wait_for_timeout(800)
        print(url, "pieces opacity", page.evaluate("[...document.querySelectorAll('[data-piece]')].map(e=>getComputedStyle(e).opacity)"), msgs)
        ctx.close()
    b.close()
