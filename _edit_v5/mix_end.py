# Mix for vid 5 v2: voice + music cut at the 50.37 s cut, original jingle over the pack ending
import json,subprocess
M=json.load(open('mix.json')); CUT=1511/30; END=1690/30
sfx=[s for s in M['sfx'] if s[1]<50.0]+[["zip.wav",CUT-0.12,0.45]]
ins=['-i','base.mov','-i',M['music']['file'],'-i','gen/outro1.mp3']
fc=[f"[0:a]atrim=0:{CUT},afade=t=out:st={CUT-0.06}:d=0.06,aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.4,apad,asplit=2[voice][key]",
    f"[1:a]atrim=0:{CUT},afade=t=out:st={CUT-0.25}:d=0.25,volume={M['music']['volume']},apad[mus]",
    "[mus][key]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=350[duck]",
    f"[2:a]atrim=0:{END-CUT},afade=t=out:st={END-CUT-0.6}:d=0.6,volume=1.3,adelay={int(CUT*1000)}|{int(CUT*1000)}[jin]"]
labels=['[voice]','[duck]','[jin]']
for i,(f,at,v) in enumerate(sfx):
    ins+=['-i','sfx/'+f]; idx=3+i; ms=int(at*1000)
    fc.append(f"[{idx}:a]volume={v},adelay={ms}|{ms}[s{i}]"); labels.append(f'[s{i}]')
fc.append(''.join(labels)+f"amix=inputs={len(labels)}:normalize=0:duration=longest,atrim=0:{END},alimiter=limit=0.89,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[a]','-c:a','pcm_s16le','mix_end.wav'],check=True)
