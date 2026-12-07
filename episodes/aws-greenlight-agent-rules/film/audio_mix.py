"""Sound mix for one film. build.py runs this inside the film folder.
Edit the marked block only. Plants and EVENTS come from film.js, so sound stays on the picture's clock."""
import json, os, sys
sys.path.insert(0, os.environ["STICKMAN_SCRIPTS"])
from audio_kit import Mix

info = json.load(open("film.json"))
m = Mix(info["dur"], seed=9)

# ---- EDIT FROM HERE ----
SFX, MUSIC, VOICE = True, True, "vo.wav"

MUSIC_DB = -14.3   # music stem about 16 dB under the voice as mixed (docs/brand.md); checked on the mix, trap L19
# No room tone, drone or other noise beds (docs/lessons.md L2). Sampled effects only.
if SFX:
    for e in info["events"]:
        t, k = e["t"], e["k"]
        if k == "tick": m.tick(t, g=.05, pan=.2)
        elif k == "cut": m.sfx("cloth2", t - .125, 1, 3500, .13, 0, .15)
        elif k == "cutL": m.sfx("cloth2", t - .115, 1, 3500, .3, 0, .15)
if MUSIC:
    m.music_file("music.mp3", gain_db=MUSIC_DB)
if VOICE:
    m.voice(VOICE, at=.3)   # film time = voice time + .3 (the offset cuts.py used)
# ---- TO HERE ----
m.write("audio.wav")
