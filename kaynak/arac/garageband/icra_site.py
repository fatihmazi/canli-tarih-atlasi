# icra_hq → site/gb (96k). Hangi eserlerin yeni icrası yayında: toplu/icra_hazir.json
import glob,json,os,subprocess
W='/home/claude/w/';J=W+'arac/garageband/toplu/icra_hazir.json';H=json.load(open(J)) if os.path.exists(J) else {}
for f in glob.glob('/mnt/user-data/outputs/icra_hq/*.m4a'):
    k=os.path.basename(f)[:-4];yerli=k.startswith('yerli_');y=W+(f'site/yerli/{k[6:]}.mp3' if yerli else f'site/gb/{k}.m4a')
    assert os.path.exists(y),y
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,*(['-b:a','128k'] if yerli else ['-c:a','aac','-b:a','96k','-movflags','+faststart']),y],check=True)
    H[k]=round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f])))
json.dump(H,open(J,'w'),ensure_ascii=False);print(len(H))
