import json,subprocess
M=json.load(open('mix.json'));T0=0.9
ins=['-i','video_fx.mp4','-ss',str(T0),'-i','joined.mp4','-i',M['music']['file']]
fc=["[1:a]aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.4,asplit=2[voice][key]",
    f"[2:a]volume={M['music']['volume']}[mus]",
    "[mus][key]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=350[duck]"]
labels=['[voice]','[duck]']
for i,(f,at,v) in enumerate(M['sfx']):
    ins+=['-i','sfx/'+f]; idx=3+i; ms=int(at*1000)
    fc.append(f"[{idx}:a]volume={v},adelay={ms}|{ms}[s{i}]"); labels.append(f'[s{i}]')
fc.append(''.join(labels)+f"amix=inputs={len(labels)}:normalize=0:duration=first,alimiter=limit=0.89,loudnorm=I=-14:TP=-1.5:LRA=11[a]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[a]','-t','37.97','-c:a','pcm_s16le','mix.wav'],check=True)
