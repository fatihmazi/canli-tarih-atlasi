# Codex'in klasik kayıtlarını siteye alır: k_<ad>.m4a (96k), tek katsayıyla -18 LUFS, tepe sınırı; sondaki sessizlik kısalır
import glob,subprocess,re,json
W='/home/claude/w/';S='gymno1 ayisigi1 traumerei elise patetik2 nocturne92 prelud_mi clair cello1 kanon air kis2 avemaria serenat ninni largo'.split()
F={f.split('/')[-1][:2]:f for f in glob.glob('/mnt/user-data/uploads/outputs/*.m4a')};sr={}
for i,k in enumerate(S,1):
    f=F[f'{i:02d}'];d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
    t=subprocess.run(['ffmpeg','-i',f,'-map','0:a:0','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',t)[-1]);s=d-1.2
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-map','0:a:0','-af',f'volume={min(8,-18-I)}dB,alimiter=limit=0.84:attack=8:release=160:level=0,afade=t=out:st={s-1.2}:d=1.2','-t',str(s),'-ar','44100','-c:a','aac','-b:a','96k','-movflags','+faststart',W+f'site/gb/k_{k}.m4a'],check=True);print(k,round(s),round(-18-I,1))
