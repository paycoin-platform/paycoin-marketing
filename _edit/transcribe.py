import json, sys
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[2] if len(sys.argv)>2 else "small", device="cpu", compute_type="int8")
import wave,numpy as np
wf=wave.open(sys.argv[1]);a=np.frombuffer(wf.readframes(wf.getnframes()),np.int16).astype(np.float32)/32768
segs, info = m.transcribe(a, language="ar", word_timestamps=True, vad_filter=False,
  initial_prompt="Fech ta3mel alesh t7eb tehlek fomek w asnanek, dentifrice charbon actif, brosse électrique, bain de bouche")
out=[]
for s in segs:
    for w in s.words: out.append({"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)})
    print(f"[{s.start:.2f}-{s.end:.2f}] {s.text}")
json.dump(out, open("words.json","w"), ensure_ascii=False, indent=0)
