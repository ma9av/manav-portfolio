import sys, json
from playwright.sync_api import sync_playwright

URL = sys.argv[1]
OUT = sys.argv[2]

def attr(page, sel, name="transform"):
    return page.evaluate("([s,n]) => { const e=document.querySelector(s); return e? (n==='opacity'? getComputedStyle(e).opacity : e.getAttribute(n) || getComputedStyle(e)[n]) : null }", [sel, name])

with sync_playwright() as p:
    b = p.chromium.launch()
    errors = []

    # ---------- no JS: everything visible
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, java_script_enabled=False)
    page = ctx.new_page()
    page.goto(URL)
    vis = page.evaluate("() => [...document.querySelectorAll('h1,h2,[data-piece],[data-reveal-body]')].every(e => getComputedStyle(e).visibility==='visible' && getComputedStyle(e).opacity==='1')") if False else None
    # JS disabled means evaluate still works in playwright; use HTML check via computed style
    page.close(); ctx.close()

    # ---------- desktop with motion
    ctx = b.new_context(viewport={"width": 1440, "height": 900})
    page = ctx.new_page()
    page.on("console", lambda m: errors.append(m.text) if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(URL)
    page.wait_for_timeout(150)
    early = page.evaluate("() => [...document.querySelectorAll('[data-piece]')].map(e => getComputedStyle(e).opacity)")
    page.screenshot(path=f"{OUT}/intro_150ms.png")
    page.wait_for_timeout(450)
    page.screenshot(path=f"{OUT}/intro_600ms.png")
    page.wait_for_timeout(2200)
    late = page.evaluate("() => [...document.querySelectorAll('[data-piece]')].map(e => [getComputedStyle(e).opacity, e.getAttribute('transform')||e.style.transform])")
    shadows = page.evaluate("() => [...document.querySelectorAll('[data-shadow]')].map(e => e.getAttribute('transform')||e.style.transform)")
    print("pieces at 150ms opacity:", early)
    print("pieces at rest:", late)
    print("shadow at rest:", shadows)
    page.screenshot(path=f"{OUT}/intro_done.png")

    # pointer parallax
    page.mouse.move(1300, 200)
    page.mouse.move(1350, 250)
    page.wait_for_timeout(800)
    par = page.evaluate("() => [...document.querySelectorAll('[data-piece]')].map(e => e.style.transform || e.getAttribute('transform'))")
    sh = page.evaluate("() => [...document.querySelectorAll('[data-shadow]')].map(e => e.style.transform || e.getAttribute('transform'))")
    print("parallax piece:", par)
    print("parallax shadow:", sh)
    cur = page.evaluate("() => { const c=document.querySelector('[class*=_cursor]'); return [c.dataset.visible, c.style.transform, document.documentElement.dataset.customCursor] }")
    print("cursor:", cur)
    # hover over link scales
    page.locator("nav a", has_text="About").first.hover()
    page.wait_for_timeout(300)
    print("cursor hover attr:", page.evaluate("document.querySelector('[class*=_arrow]').dataset.hover"))
    page.mouse.down()
    page.wait_for_timeout(250)
    print("cursor pressed:", page.evaluate("[document.querySelector('[class*=_arrow]').dataset.pressed, getComputedStyle(document.querySelector('[class*=_arrow]')).transform]"))
    page.mouse.up()
    page.screenshot(path=f"{OUT}/cursor_over_link.png", clip={"x": 500, "y": 0, "width": 940, "height": 120})
    # leave window
    page.evaluate("document.documentElement.dispatchEvent(new MouseEvent('mouseleave'))")
    page.wait_for_timeout(100)
    print("cursor after leave:", page.evaluate("[document.querySelector('[class*=_cursor]').dataset.visible, document.documentElement.dataset.customCursor || null]"))

    # scroll drift
    page.mouse.move(5, 5)
    page.evaluate("window.scrollTo(0, 400)")
    page.wait_for_timeout(1200)
    print("drift wrappers:", page.evaluate("() => [...document.querySelectorAll('[data-drift]')].map(e => e.style.transform || e.getAttribute('transform'))"))
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(1200)
    print("drift back:", page.evaluate("() => [...document.querySelectorAll('[data-drift]')].map(e => e.style.transform || e.getAttribute('transform'))"))

    # reveals
    hidden_before = page.evaluate("() => [...document.querySelectorAll('[data-reveal]')].map(s => [s.id, getComputedStyle(s.querySelector('[data-reveal-title]')).opacity])")
    print("reveal opacity before scrolling:", hidden_before)
    h = page.evaluate("document.documentElement.scrollHeight")
    y = 0
    while y < h:
        y += 400
        page.evaluate(f"window.scrollTo(0,{y})")
        page.wait_for_timeout(120)
    page.wait_for_timeout(1000)
    print("reveal opacity after:", page.evaluate("() => [...document.querySelectorAll('[data-reveal]')].map(s => [s.id, getComputedStyle(s.querySelector('[data-reveal-title]')).opacity, getComputedStyle(s.querySelector('[data-reveal-body]')).opacity])"))
    sq = page.evaluate("() => { const p=document.querySelector('svg[class*=_squiggle] path'); return [getComputedStyle(p).strokeDashoffset, p.getAttribute('pathLength'), document.querySelector('svg[class*=_squiggle]').getBoundingClientRect().toJSON()] }")
    print("squiggle at bottom:", sq)
    page.evaluate("window.scrollTo(0,0)")
    page.wait_for_timeout(1000)
    print("squiggle at top offset:", page.evaluate("getComputedStyle(document.querySelector('svg[class*=_squiggle] path')).strokeDashoffset"))
    page.screenshot(path=f"{OUT}/desktop_top.png")
    page.evaluate("window.scrollTo(0, 1500)")
    page.wait_for_timeout(1000)
    page.screenshot(path=f"{OUT}/desktop_mid.png")
    ctx.close()

    # ---------- reduced motion
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = ctx.new_page()
    page.goto(URL)
    page.wait_for_timeout(400)
    print("reduced pieces:", page.evaluate("() => [...document.querySelectorAll('[data-piece],[data-hero-text],[data-reveal-title],[data-reveal-body]')].map(e => getComputedStyle(e).opacity + '/' + getComputedStyle(e).visibility).filter(v => v !== '1/visible').length + ' not visible'"))
    print("reduced squiggle display:", page.evaluate("(() => { const s=document.querySelector('svg[class*=_squiggle]'); return s ? getComputedStyle(s).display : 'absent' })()"))
    ctx.close()

    # ---------- mobile menu
    ctx = b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.on("console", lambda m: errors.append("mobile: " + m.text) if m.type in ("error", "warning") else None)
    page.goto(URL)
    page.wait_for_timeout(2500)
    btn = page.locator("nav button[aria-controls=mobile-menu]")
    print("menu btn:", btn.get_attribute("aria-expanded"), "overlay hidden:", page.evaluate("document.getElementById('mobile-menu').hidden"))
    print("cursor on touch:", page.evaluate("getComputedStyle(document.querySelector('[class*=_cursor]')).display"))
    page.evaluate("window.scrollTo(0, 600)")
    page.wait_for_timeout(300)
    btn.tap()
    page.wait_for_timeout(250)
    page.screenshot(path=f"{OUT}/menu_opening.png")
    page.wait_for_timeout(900)
    page.screenshot(path=f"{OUT}/menu_open.png")
    print("open:", btn.get_attribute("aria-expanded"), "focus:", page.evaluate("document.activeElement.getAttribute('aria-label')"),
          "overflow:", page.evaluate("getComputedStyle(document.documentElement).overflow"),
          "inert:", page.evaluate("document.getElementById('top').inert"),
          "squiggle:", page.evaluate("getComputedStyle(document.querySelector('svg[class*=_squiggle]')).display"))
    # tab trap
    seq = []
    for i in range(12):
        page.keyboard.press("Tab")
        seq.append(page.evaluate("document.activeElement.textContent.trim().slice(0,18) || document.activeElement.getAttribute('aria-label')"))
    print("tab order:", seq)
    inside = page.evaluate("document.getElementById('mobile-menu').contains(document.activeElement)")
    print("focus still inside:", inside)
    page.keyboard.press("Escape")
    page.wait_for_timeout(600)
    print("after esc:", btn.get_attribute("aria-expanded"), "hidden:", page.evaluate("document.getElementById('mobile-menu').hidden"),
          "focus:", page.evaluate("document.activeElement.getAttribute('aria-label')"),
          "overflow:", page.evaluate("getComputedStyle(document.documentElement).overflow"))
    # link click scrolls
    btn.tap()
    page.wait_for_timeout(900)
    page.locator("#mobile-menu a", has_text="Projects").tap()
    page.wait_for_timeout(1500)
    print("after link:", btn.get_attribute("aria-expanded"), "scrollY:", page.evaluate("Math.round(scrollY)"),
          "projects top:", page.evaluate("Math.round(document.getElementById('projects').getBoundingClientRect().top)"),
          "hash:", page.evaluate("location.hash"))
    # close button
    btn.tap(); page.wait_for_timeout(900)
    page.locator("#mobile-menu button[aria-label='Close menu']").tap()
    page.wait_for_timeout(600)
    print("after close btn:", btn.get_attribute("aria-expanded"))
    page.screenshot(path=f"{OUT}/mobile_after.png")
    ctx.close()

    print("console issues:", errors)
    b.close()

