#!/usr/bin/env python3
"""Verify exactly one visible canonical brand in authenticated workspaces."""
import json, sys, time, urllib.request, websocket

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000"
CDP = sys.argv[2] if len(sys.argv) > 2 else "http://127.0.0.1:9226"
targets = json.load(urllib.request.urlopen(f"{CDP}/json/list"))
target = next(item for item in targets if item["type"] == "page" and (item["url"].startswith(BASE) or item["url"] == "about:blank"))
ws = websocket.create_connection(target["webSocketDebuggerUrl"], timeout=180)
message_id = 0
failures = []

def command(method, params=None):
    global message_id
    message_id += 1; current = message_id
    ws.send(json.dumps({"id": current, "method": method, "params": params or {}}))
    while True:
        message = json.loads(ws.recv())
        if message.get("id") == current: return message.get("result", {})

def evaluate(expression): return command("Runtime.evaluate", {"expression": expression, "returnByValue": True, "awaitPromise": True})["result"].get("value")
def check(value, label):
    print(f"{'PASS' if value else 'FAIL'}  {label}")
    if not value: failures.append(label)
def navigate(path):
    command("Page.navigate", {"url": f"{BASE}{path}"}); time.sleep(.8)
def session(role, name):
    evaluate(f"localStorage.setItem('surecure_session', {json.dumps(json.dumps({'authenticated': True, 'role': role, 'name': name, 'email': role + '@surecure.test'}))})")

navigate("/login")
routes = {
  "patient": ("Aarav Mehta", ["/patient/dashboard", "/patient/doctors", "/patient/settings", "/patient/blood-banks", "/patient/veterinary"]),
  "doctor": ("Dr. Sarah Jenkins", ["/doctor/dashboard", "/doctor/profile", "/doctor/settings"]),
  "ambulance": ("Metro Emergency Services", ["/ambulance/dashboard", "/ambulance/requests", "/ambulance/fleet", "/ambulance/crew", "/ambulance/coverage", "/ambulance/availability", "/ambulance/documents", "/ambulance/settings"]),
  "vendor": ("City Care Hospital", ["/vendor/dashboard", "/vendor/facility", "/vendor/settings"]),
  "medical-representative": ("Alex Morgan", ["/medical-representative/dashboard", "/medical-representative/contacts", "/medical-representative/settings"]),
}
command("Emulation.setDeviceMetricsOverride", {"width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False})
for role, (name, paths) in routes.items():
    session(role, name)
    for path in paths:
        navigate(path)
        count = evaluate("[...document.querySelectorAll('[data-testid=\"surecure-brand\"]')].filter(e => e.getClientRects().length > 0).length")
        check(count == 1, f"One visible brand: {path}")
        check(evaluate("!document.querySelector('header [data-testid=\"surecure-brand\"]')"), f"Header has no brand: {path}")

for role, (name, paths) in routes.items():
    session(role, name); navigate(paths[0])
    command("Emulation.setDeviceMetricsOverride", {"width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True})
    navigate(paths[0])
    count = evaluate("[...document.querySelectorAll('[data-testid=\"surecure-brand\"]')].filter(e => e.getClientRects().length > 0).length")
    check(count == 1, f"One visible mobile brand: {role}")
    check(evaluate("!document.querySelector('header [data-testid=\"surecure-brand\"]')"), f"Mobile header has no brand: {role}")
    command("Emulation.setDeviceMetricsOverride", {"width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False})

ws.close(); sys.exit(1 if failures else 0)
