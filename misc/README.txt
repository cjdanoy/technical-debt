========================================================
 KEYDENCE  v4.1.1   —   by Technical Debt
 A keyboard / numpad chord machine (MIDI plugin)
========================================================

WHAT IT IS
KEYDENCE turns single keys into full, voice-led chords. You hold
a quality on the numpad and play a note on your keyboard; KEYDENCE
builds the chord, leads it smoothly from the previous one, and can
arpeggiate, add bass, lock to a scale, and more.

IMPORTANT: KEYDENCE is a MIDI plugin. It does not make sound on its
own — it sends MIDI notes to whatever instrument follows it. Put a
synth, piano, or sampler after it (see "Routing" below).


--------------------------------------------------------
 INSTALL  (Windows, VST3)
--------------------------------------------------------
1. Copy "Keydence.vst3" into your VST3 folder:
      C:\Program Files\Common Files\VST3
   (or your user VST3 folder if you keep plugins there)

2. In your DAW, rescan plugins (or restart the DAW).

3. If Windows shows an "unknown publisher" warning, that's normal
   for free plugins — allow it / click through.


--------------------------------------------------------
 ROUTING  (how to hear it)
--------------------------------------------------------
KEYDENCE outputs MIDI on channel 1. Place an instrument after it:

  Ableton:  Put KEYDENCE on a MIDI track, then add an instrument
            AFTER it on the same track. Play your keyboard.
  Logic:    Use it as a MIDI FX before the instrument.
  FL:       Route KEYDENCE's MIDI out to an instrument channel.
  Reaper:   Add KEYDENCE, then the instrument, on the same track.


--------------------------------------------------------
 HOW TO PLAY
--------------------------------------------------------
- Play a NOTE on your keyboard = that note becomes the chord root.
- HOLD a quality on the numpad while playing = builds that chord.
- No quality held = the note(s) pass straight through.

CHORD QUALITIES (numpad, hold while playing a note):
  NP1 Major   NP2 Minor   NP3 Sus2   NP4 Sus4
  NP5 Dim     NP6 Aug     NP7 m7b5

EXTENSIONS (numpad, stack on top of a quality):
  NP8  add 6th        NP9  add 7th       NP0  add 9th
  NP/  add 11th       NP*  add bass (root an octave below)

VOICING / CONTROL:
  NP+ / NP-   step the voicing up / down (also gives inversions)
  ENTER       hold (latch) the current chord
  SPACE       PANIC — stop all sound


--------------------------------------------------------
 ON-SCREEN BUTTONS
--------------------------------------------------------
  BASS    left-click on/off, right-click cycles bass mode
          (Root, Root+Oct, Fifth, Walking)
  KEY     pick a musical key
  SCALE   lock played notes to the chosen scale
  PERF    cycle performance mode (None / Arp / Strum, etc.)
  LAYER   when ON, chords auto-sustain so you can play melody
          notes on top of them
  OCT     left-click octave up, right-click octave down
  INV     left-click next inversion, right-click previous
  PANIC   stop all sound  [SPACE]
  OPTIONS keybindings (click to rebind), UI scale, MIDI Learn,
          and Presets (save/load your setup)


--------------------------------------------------------
 MIDI LEARN
--------------------------------------------------------
OPTIONS -> MIDI Learn -> pick an action -> move a knob or press a
pad on your controller to bind it. Qualities/extensions work like
held keys (pad down = on, up = off), so momentary pads work best.


--------------------------------------------------------
 PRESETS
--------------------------------------------------------
OPTIONS -> Presets -> "Save current as preset..." saves your whole
setup (bass, key, scale, octave, layer, voicing, inversion, MIDI
map). Saved presets appear in the same menu to load instantly.


--------------------------------------------------------
 NOTES
--------------------------------------------------------
- Unsigned free plugin: a security warning on first load is normal.
- MIDI only — remember to put an instrument after it.
- Found a bug or have feedback? ____________________ (your contact)

Enjoy. — Technical Debt
