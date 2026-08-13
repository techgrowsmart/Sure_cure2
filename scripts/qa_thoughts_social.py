#!/usr/bin/env python3
"""CDP browser smoke test for the Thoughts social feed."""
import base64, json, sys, time, urllib.request, websocket

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
CDP = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:9224"
targets = json.load(urllib.request.urlopen(f"{CDP}/json/list"))
target = next(item for item in targets if item["type"] == "page" and (item["url"].startswith(BASE) or item["url"] == "about:blank"))
ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=180)
counter = 0
failures = []

def command(method, params=None):
    global counter
    counter += 1; current = counter
    ws.send(json.dumps({"id": current, "method": method, "params": params or {}}))
    while True:
        message = json.loads(ws.recv())
        if message.get("id") == current: return message.get("result", {})

def evaluate(expression): return command("Runtime.evaluate", {"expression": expression, "returnByValue": True, "awaitPromise": True})["result"].get("value")
def check(value, label):
    print(f"{'PASS' if value else 'FAIL'}  {label}")
    if not value: failures.append(label)
def click(text): return evaluate(f"[...document.querySelectorAll('button')].find(b => b.innerText.trim() === {json.dumps(text)})?.click()")

command("Page.navigate", {"url": f"{BASE}/login"}); time.sleep(1)
command("Emulation.setDeviceMetricsOverride", {"width": 1440, "height": 1000, "deviceScaleFactor": 1, "mobile": False})
session = json.dumps({"authenticated": True, "role": "patient", "name": "Aarav Mehta", "email": "aarav.mehta@surecure.test"})
evaluate(f"localStorage.setItem('surecure_session', {json.dumps(session)}); localStorage.removeItem('surecure_thoughts_social_state_v3')")
command("Page.navigate", {"url": f"{BASE}/health-thoughts"}); time.sleep(2)
body = evaluate("document.body.innerText")
check("Thoughts" in body, "Product title is Thoughts")
check("SureCure Thoughts" not in body and "Health Thoughts" not in body, "Forbidden product names are absent")
check("Share a health thought" not in body, "Patient composer is not rendered")
check(all(label in body for label in ["Doctor Spotlight", "Veterinary Spotlight", "Hospital & Diagnostic Spotlight", "Blood Bank & Pharmacy Spotlight"]), "All paid Spotlight lanes render")
ad_count = evaluate("document.querySelectorAll('[aria-label=\"Advertisement\"]').length")
spotlight_label = "spotlight · sponsored" in body.lower()
print(f"INFO  advertisement modules={ad_count}, sponsored label={spotlight_label}")
check(ad_count > 0 and spotlight_label, "Ads and Spotlight use distinct labels")
check(evaluate("document.querySelectorAll('main > div > aside').length === 2"), "Desktop side rails are present")
check(evaluate("document.querySelectorAll('article').length >= 10"), "Single social feed is populated")
check(evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), "No horizontal page scrollbar")
check(evaluate("document.querySelectorAll('.marquee-left').length > 0 && document.querySelectorAll('.marquee-right').length > 0"), "Spotlight directions alternate")
with open("/tmp/surecure-thoughts-qa.png", "wb") as screenshot:
    screenshot.write(base64.b64decode(command("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})["data"]))

legacy_labels = ["React", "Comment", "Share", "Save", "Care", "Insightful", "Support", "Inspired", "Thanks"]
check(evaluate(f"![...document.querySelectorAll('button')].some(b => {json.dumps(legacy_labels)}.includes(b.innerText.trim()))"), "Legacy social control vocabulary is absent")
click("Pulse"); time.sleep(.2)
check(evaluate("Boolean(document.querySelector('[role=menu][aria-label=\"Choose a Pulse\"]'))"), "Pulse panel opens")
click("Clear"); time.sleep(.4)
check("Clear" in evaluate("document.querySelector('article')?.innerText || ''"), "Selected Pulse persists in UI")
check(evaluate("JSON.parse(localStorage.getItem('surecure_thoughts_social_state_v3')).pulses['post-1'] === 'clear'"), "Pulse persists in social service store")
click("Clear"); time.sleep(.2); click("Uplift"); time.sleep(.3)
check(evaluate("JSON.parse(localStorage.getItem('surecure_thoughts_social_state_v3')).pulses['post-1'] === 'uplift'"), "Changing a Pulse persists")
click("Uplift"); time.sleep(.2); evaluate("document.querySelector('button[aria-label^=\"Pulse Uplift:\"]')?.click()"); time.sleep(.3)
check(evaluate("!JSON.parse(localStorage.getItem('surecure_thoughts_social_state_v3')).pulses['post-1']"), "Selecting an active Pulse removes it")

click("Discuss"); time.sleep(.2)
evaluate("const i=document.querySelector('input[aria-label=\"Join the discussion\"]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'Helpful context, thank you.'); i.dispatchEvent(new Event('input',{bubbles:true}))")
time.sleep(.2); evaluate("document.querySelector('button[aria-label=\"Post discussion\"]')?.click()"); time.sleep(.4)
check(evaluate("JSON.parse(localStorage.getItem('surecure_thoughts_social_state_v3')).comments.length === 1"), "Discussion creation persists")

click("Keep"); time.sleep(.3); click("Kept"); time.sleep(.3)
check(evaluate("document.querySelectorAll('article').length >= 1"), "Kept tab reflects kept records")
click("For You"); time.sleep(.3)
click("Follow"); time.sleep(.3); click("Following"); time.sleep(.3)
check(evaluate("document.querySelectorAll('article').length >= 1"), "Following tab reflects followed authors")
click("For You"); time.sleep(.2)
evaluate("const i=document.querySelector('input[placeholder*=\"Search Thoughts\"]'); i.value='blood donation'; i.dispatchEvent(new Event('input',{bubbles:true}))"); time.sleep(.4)
check("Importance of Blood Donation" in evaluate("document.body.innerText"), "Search filters title/body/topic/author")
evaluate("const i=document.querySelector('input[placeholder*=\"Search Thoughts\"]'); i.value=''; i.dispatchEvent(new Event('input',{bubbles:true}))"); time.sleep(.2)
click("Cardiology"); time.sleep(.3)
check(evaluate("[...document.querySelectorAll('article')].some(a => a.innerText.includes('Heart Health'))"), "Topic chip filters feed")
check(evaluate("[...document.querySelectorAll('a')].filter(a => /View (Profile|Centre|Store)/.test(a.innerText)).every(a => a.getAttribute('href')?.startsWith('/patient/'))"), "Spotlight CTAs use Patient routes")
check(evaluate("[...document.querySelectorAll('a')].every(a => a.getAttribute('href') !== '#')"), "No placeholder links")

ws.close(); sys.exit(1 if failures else 0)
