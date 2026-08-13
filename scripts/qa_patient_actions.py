#!/usr/bin/env python3
"""Small CDP smoke test for Patient marketplace controls on a running dev app."""

import json
import base64
import sys
import time
import urllib.request

import websocket


BASE_URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
CDP_URL = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:9224"


class Page:
    def __init__(self):
        targets = json.load(urllib.request.urlopen(f"{CDP_URL}/json/list"))
        target = next(item for item in targets if item["type"] == "page" and (item["url"] == "about:blank" or item["url"].startswith(BASE_URL)))
        self.socket = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=10)
        self.message_id = 0

    def command(self, method, params=None):
        self.message_id += 1
        current = self.message_id
        self.socket.send(json.dumps({"id": current, "method": method, "params": params or {}}))
        while True:
            message = json.loads(self.socket.recv())
            if message.get("id") == current:
                if "error" in message:
                    raise RuntimeError(message["error"])
                return message.get("result", {})

    def evaluate(self, expression):
        result = self.command("Runtime.evaluate", {"expression": expression, "returnByValue": True, "awaitPromise": True})
        return result["result"].get("value")

    def navigate(self, path):
        self.command("Page.navigate", {"url": f"{BASE_URL}{path}"})
        for _ in range(60):
            time.sleep(0.15)
            if self.evaluate("document.readyState") == "complete":
                break
        time.sleep(0.8)


def check(condition, label):
    print(f"{'PASS' if condition else 'FAIL'}  {label}")
    if not condition:
        failures.append(label)


failures = []
page = Page()
page.command("Page.enable")
page.command("Runtime.enable")
page.navigate("/login")
session = json.dumps({"authenticated": True, "role": "patient", "name": "Aarav Mehta", "email": "aarav.mehta@surecure.test", "image": "/demo/avatars/patients/aarav-mehta.jpg"})
page.evaluate(f"localStorage.setItem('surecure_session', {json.dumps(session)})")
page.navigate("/patient/blood-banks")

body = page.evaluate("document.body.innerText")
check("Blood Bank Spotlight" in body, "Spotlight is first-class content")
check("Blood Banks Near You" in body, "Organic results render")
check("Search blood banks or areas" not in body, "Duplicate local search is absent")
check("All Blood Groups" not in body, "Unsafe blood-group filter is absent")
check("Blood donation centres and transfusion services near you" not in body, "Legacy subtitle is absent")
check(page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), "No horizontal page overflow")

buttons = page.evaluate("[...document.querySelectorAll('button')].map(b => b.innerText.trim())")
check("Facility Type" in buttons and "Services" in buttons and "Open 24/7" in buttons, "Compact desktop filters render")

before_count = page.evaluate("document.querySelector('[aria-labelledby=\"blood-bank-results-title\"] p')?.innerText")
page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Open 24/7')?.click()")
time.sleep(0.8)
check("open24=true" in page.evaluate("location.search"), "Open 24/7 updates URL")
after_count = page.evaluate("document.querySelector('[aria-labelledby=\"blood-bank-results-title\"] p')?.innerText")
check(before_count != after_count, "Open 24/7 changes organic results")
check("Open 24/7" in page.evaluate("document.querySelector('[aria-label=\"Selected filters\"]')?.innerText || ''"), "Selected filter chip renders")
page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Clear All')?.click()")
time.sleep(0.8)
check(page.evaluate("location.search") == "", "Clear All resets URL")
check(page.evaluate("!document.querySelector('[aria-label=\"Selected filters\"]')"), "Clear All removes selected chips")

page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Facility Type')?.click()")
page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Hospital Blood Bank')?.click()")
time.sleep(0.5)
check("type=hospital-blood-bank" in page.evaluate("location.search"), "Facility Type updates URL")
page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Clear All')?.click()")
time.sleep(0.4)

page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Services')?.click()")
page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Blood Donation')?.click()")
time.sleep(0.5)
check("service=blood-donation" in page.evaluate("location.search"), "Services updates URL")
page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Clear All')?.click()")
time.sleep(0.4)

if page.evaluate("[...document.querySelectorAll('button')].some(b => b.innerText.trim() === 'Rating')"):
    page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Rating')?.click()")
    page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === '4+ stars')?.click()")
    time.sleep(0.5)
    check("rating=4" in page.evaluate("location.search"), "Rating updates URL")
    page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Clear All')?.click()")
    time.sleep(0.4)

if page.evaluate("[...document.querySelectorAll('button')].some(b => b.innerText.trim() === 'Distance')"):
    page.command("Browser.grantPermissions", {"origin": BASE_URL, "permissions": ["geolocation"]})
    page.command("Emulation.setGeolocationOverride", {"latitude": 26.7271, "longitude": 88.3953, "accuracy": 20})
    page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Distance')?.click()")
    page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Within 5 km')?.click()")
    time.sleep(0.8)
    check("distance=5" in page.evaluate("location.search"), "Distance uses browser location and updates URL")
    page.evaluate("[...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Clear All')?.click()")
    time.sleep(0.4)

links = page.evaluate("[...document.querySelectorAll('a')].map(a => ({text:a.innerText.trim(), href:a.getAttribute('href')}))")
check(any(item["text"] == "View Centre" and item["href"].startswith("/patient/facilities/") for item in links), "View Centre uses canonical profile route")
check(any("Directions" in item["text"] and item["href"].startswith("https://www.google.com/maps") for item in links), "Directions has a real maps URL")
check(any(item["href"] and item["href"].startswith("tel:") for item in links), "Call has a real telephone URL")
check(all(item["href"] != "#" for item in links), "No placeholder hash links")
check("Call to confirm" in body, "Blood availability uses safe call-to-confirm copy")

save_label = page.evaluate("[...document.querySelectorAll('button')].find(b => /^(Save|Remove) /.test(b.getAttribute('aria-label') || ''))?.getAttribute('aria-label')")
check(bool(save_label), "Save action renders")
if save_label:
    page.evaluate("[...document.querySelectorAll('button')].find(b => /^(Save|Remove) /.test(b.getAttribute('aria-label') || ''))?.click()")
    time.sleep(0.3)
    check(page.evaluate("Boolean(localStorage.getItem('surecure_saved_providers'))"), "Save persists through the saved-entity store")

screenshot = page.command("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})["data"]
with open("/tmp/surecure-blood-bank-qa.png", "wb") as output:
    output.write(base64.b64decode(screenshot))

for route in ["/patient/dashboard", "/patient/doctors", "/patient/hospitals", "/patient/labs", "/patient/pharmacy", "/patient/veterinary", "/patient/pet-care", "/patient/appointments", "/patient/settings"]:
    page.navigate(route)
    check(page.evaluate("location.pathname") == route, f"Patient route loads: {route}")
    check(page.evaluate("![...document.querySelectorAll('a')].some(a => a.getAttribute('href') === '#')"), f"No hash links: {route}")

page.socket.close()
sys.exit(1 if failures else 0)
