"""
Keydence Key Server
Captures global keypresses and broadcasts them via WebSocket to the browser overlay.

Install deps once:
    pip install pynput websockets

Run:
    python keyserver.py

Then open keydence-demo.html in Chrome as an OBS Browser Source.
"""

import asyncio
import json
import threading
import websockets
from pynput import keyboard

# All connected browser clients
clients = set()

# pynput keycode -> browser KeyboardEvent.code
KEY_MAP = {
    keyboard.Key.backspace:  'Backspace',
    keyboard.Key.tab:        'Tab',
    keyboard.Key.enter:      'Enter',
    keyboard.Key.shift:      'ShiftLeft',
    keyboard.Key.shift_r:    'ShiftRight',
    keyboard.Key.ctrl_l:     'ControlLeft',
    keyboard.Key.ctrl_r:     'ControlRight',
    keyboard.Key.alt_l:      'AltLeft',
    keyboard.Key.alt_r:      'AltRight',
    keyboard.Key.caps_lock:  'CapsLock',
    keyboard.Key.space:      'Space',
    keyboard.Key.esc:        'Escape',
    keyboard.Key.num_lock:   'NumLock',
    keyboard.Key.insert:     'Insert',
    keyboard.Key.home:       'Home',
    keyboard.Key.page_up:    'PageUp',
    keyboard.Key.delete:     'Delete',
    keyboard.Key.end:        'End',
    keyboard.Key.page_down:  'PageDown',
    keyboard.Key.up:         'ArrowUp',
    keyboard.Key.down:       'ArrowDown',
    keyboard.Key.left:       'ArrowLeft',
    keyboard.Key.right:      'ArrowRight',
}

# Windows virtual key codes for numpad
VK_MAP = {
    96:  'Numpad0',
    97:  'Numpad1',
    98:  'Numpad2',
    99:  'Numpad3',
    100: 'Numpad4',
    101: 'Numpad5',
    102: 'Numpad6',
    103: 'Numpad7',
    104: 'Numpad8',
    105: 'Numpad9',
    106: 'NumpadMultiply',
    107: 'NumpadAdd',
    109: 'NumpadSubtract',
    110: 'NumpadDecimal',
    111: 'NumpadDivide',
}

CHAR_TO_CODE = {
    '`':'Backquote', '-':'Minus', '=':'Equal', '[':'BracketLeft',
    ']':'BracketRight', '\\':'Backslash', ';':'Semicolon', "'": 'Quote',
    ',':'Comma', '.':'Period', '/':'Slash',
    '1':'Digit1','2':'Digit2','3':'Digit3','4':'Digit4','5':'Digit5',
    '6':'Digit6','7':'Digit7','8':'Digit8','9':'Digit9','0':'Digit0',
}

# Shift variants map back to base key code
SHIFT_MAP = {
    '~':'Backquote','!':'Digit1','@':'Digit2','#':'Digit3','$':'Digit4',
    '%':'Digit5','^':'Digit6','&':'Digit7','*':'Digit8','(':'Digit9',
    ')':'Digit0','_':'Minus','+':'Equal','{':'BracketLeft','}':'BracketRight',
    '|':'Backslash',':':'Semicolon','"':'Quote','<':'Comma','>':'Period',
    '?':'Slash',
}

loop = asyncio.new_event_loop()

def resolve_code(key):
    if key in KEY_MAP:
        return KEY_MAP[key]
    # Check VK code first (catches numpad keys reliably)
    vk = getattr(key, 'vk', None)
    if vk and vk in VK_MAP:
        return VK_MAP[vk]
    if hasattr(key, 'char') and key.char:
        ch = key.char
        if ch.upper() in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
            return 'Key' + ch.upper()
        if ch in CHAR_TO_CODE:
            return CHAR_TO_CODE[ch]
        if ch in SHIFT_MAP:
            return SHIFT_MAP[ch]
    return None

def broadcast(msg):
    if not clients:
        return
    data = json.dumps(msg)
    async def _send():
        dead = set()
        for ws in clients:
            try:
                await ws.send(data)
            except:
                dead.add(ws)
        clients.difference_update(dead)
    asyncio.run_coroutine_threadsafe(_send(), loop)

def on_press(key):
    code = resolve_code(key)
    if code:
        broadcast({'type': 'keydown', 'code': code})

def on_release(key):
    code = resolve_code(key)
    if code:
        broadcast({'type': 'keyup', 'code': code})

async def handler(ws):
    clients.add(ws)
    print(f'  Browser connected ({len(clients)} client(s))')
    try:
        await ws.wait_closed()
    finally:
        clients.discard(ws)
        print(f'  Browser disconnected ({len(clients)} client(s))')

async def main():
    print('Keydence Key Server running on ws://localhost:8766')
    print('Open keydence-demo.html in Chrome / OBS Browser Source')
    print('Press Ctrl+C to stop\n')
    async with websockets.serve(handler, 'localhost', 8766):
        await asyncio.Future()  # run forever

def start_listener():
    with keyboard.Listener(on_press=on_press, on_release=on_release) as listener:
        listener.join()

if __name__ == '__main__':
    t = threading.Thread(target=start_listener, daemon=True)
    t.start()
    loop.run_until_complete(main())
