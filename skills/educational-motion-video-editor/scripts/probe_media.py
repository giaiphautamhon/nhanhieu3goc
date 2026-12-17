import subprocess,sys,json
f=sys.argv[1]
r=subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',f],capture_output=True,text=True,check=True)
p=json.loads(r.stdout)
assert any(s['codec_type']=='video' for s in p['streams']), 'missing video'
assert any(s['codec_type']=='audio' for s in p['streams']), 'missing audio'
subprocess.run(['ffmpeg','-v','error','-xerror','-i',f,'-map','0:v:0','-map','0:a:0','-f','null','-'],check=True)
print(json.dumps({'decode':'pass','probe':p,'warning':'Decode does not verify lip sync or full playback.'},ensure_ascii=False,indent=2))
