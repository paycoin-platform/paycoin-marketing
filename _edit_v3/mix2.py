import subprocess
M=0.2
sfx=[('tink',1.35,0.18),('tink',1.43,0.15),('tink',1.58,0.15),('tink',1.65,0.15),('tink',1.71,0.15),('pencil',3.05,0.45),('pencil',3.48,0.45),('pencil',3.86,0.4),('pencil',4.12,0.35),
     ('stamp',10.0,0.6),('swellup',12.15,0.45),('whoom',13.85,0.35),('whoom',16.5,0.35),
     ('bub',19.1,0.25),('bub',19.55,0.2),('bub',20.0,0.25),('bub',20.6,0.2),('bub',21.1,0.25),('bub',21.6,0.2),
     ('golddong',22.4,0.4),('swipeup',33.95,0.45),('tap',34.55,0.6),('whoom',36.25,0.3),('party',36.62,0.55)]
ins=['-i','joined.mov','-i','sfx/music.wav']
fc=['[0:a]aresample=48000,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.3,asplit=2[voice][key]',f'[1:a]volume={M}[mus]','[mus][key]sidechaincompress=threshold=0.04:ratio=6:attack=20:release=350[duck]']
lab=['[voice]','[duck]']
for i,(n,at,v) in enumerate(sfx):
    ins+=['-i',f'sfx/{n}.wav']; ms=int(at*1000); fc.append(f'[{i+2}:a]volume={v},adelay={ms}|{ms}[s{i}]'); lab.append(f'[s{i}]')
fc.append(''.join(lab)+f'amix=inputs={len(lab)}:normalize=0:duration=first,alimiter=limit=0.89,loudnorm=I=-14:TP=-1.5:LRA=11[a]')
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[a]','-t','39.3','-c:a','pcm_s16le','mix.wav'],check=True)
