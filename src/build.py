# Baut die eine index.html für GitHub Pages / Vercel und kopiert das Relay
import re,os,shutil,sys
src=os.path.dirname(os.path.abspath(__file__)); out=sys.argv[1]
h=open(src+'/index.html').read()
h=re.sub(r'<script src="(\w+\.js)"></script>',lambda m:'<script>\n'+open(src+'/'+m[1]).read()+'\n</script>',h)
os.makedirs(out+'/api',exist_ok=True); open(out+'/index.html','w').write(h)
shutil.copy(src+'/grab.js',out+'/api/_grab.js'); shutil.copy(src+'/nc.js',out+'/api/nc.js')
shutil.copy(src+'/aion2-live.cmd',out+'/aion2-live.cmd')
