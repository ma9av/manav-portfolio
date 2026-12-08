import sys
from playwright.sync_api import sync_playwright

out = sys.argv[1]
with sync_playwright() as p:
    b = p.chromium.launch()

    # Desktop: project row hover, nav hover, button hover, ticker motion
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.goto("http://localhost:3100")
    page.wait_for_timeout(500)
    page.locator("#projects").scroll_into_view_if_needed()
    row = page.locator("[class*=desktopRow]").first
    row.hover()
    page.wait_for_timeout(400)
    page.locator("#projects").screenshot(path=f"{out}/projects_hover.png")
    page.locator("nav a", has_text="Projects").first.hover()
    page.wait_for_timeout(400)
    page.evaluate("window.scrollTo(0,0)")
    page.screenshot(path=f"{out}/nav_hover.png", clip={"x": 600, "y": 0, "width": 840, "height": 100})
    page.locator("#contact").scroll_into_view_if_needed()
    page.locator("a", has_text="Download resume").first.hover()
    page.wait_for_timeout(400)
    page.locator("#contact").screenshot(path=f"{out}/contact_hover.png")

    # Ticker transform advances
    page.evaluate("window.scrollTo(0,0)")
    page.mouse.move(5, 50)
    t = lambda: page.evaluate("getComputedStyle(document.querySelector('[class*=Ticker_track], [class*=track]')).transform")
    a = t(); page.wait_for_timeout(1000); c = t()
    print("ticker", a, "->", c)
    print("repeat copies per half:", page.evaluate("document.querySelector('[class*=half]').children.length"))
    ctx.close()

    # Reduced motion: ticker static
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = ctx.new_page()
    page.goto("http://localhost:3100")
    page.wait_for_timeout(800)
    print("reduced", page.evaluate("getComputedStyle(document.querySelector('[class*=track]')).transform"))
    ctx.close()

    # Mobile accordion
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.goto("http://localhost:3100")
    page.wait_for_timeout(500)
    btns = page.locator("#projects button[aria-expanded]")
    print("initial", [btns.nth(i).get_attribute("aria-expanded") for i in range(btns.count())])
    btns.nth(2).tap()
    page.wait_for_timeout(200)
    print("after tap 3", [btns.nth(i).get_attribute("aria-expanded") for i in range(btns.count())])
    page.locator("#projects").screenshot(path=f"{out}/projects_mobile.png")
    ctx.close()
    b.close()
