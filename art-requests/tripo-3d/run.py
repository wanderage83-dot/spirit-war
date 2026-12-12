import json,subprocess,time,os
L=json.load(open('list.json'))
SUF=" Stylized hand-painted game asset for an East Asian fantasy strategy game, soft colors, clean readable shapes, single isolated object, no ground plane, no people."
def api(path,body=None):
    cmd=['curl','-s','-m','40','-H','Authorization: Bearer proxy-injected']
    if body is not None: cmd+=['-H','Content-Type: application/json','-d',json.dumps(body)]
    try: return json.loads(subprocess.check_output(cmd+['https://api.tripo3d.ai/v2/openapi'+path]))
    except Exception as e: return {'code':-1,'message':str(e)}
st=json.load(open('tasks.json'));done=set(json.load(open('done.json'))) if os.path.exists('done.json') else set()
os.makedirs('raw',exist_ok=True)
t0=time.time()
while time.time()-t0<3000:
    active=0
    for k,tid in list(st.items()):
        if k in done: continue
        r=api('/task/'+tid)
        d=r.get('data') or {}
        s=d.get('status')
        if s=='success':
            o=d['output']
            subprocess.run(['curl','-s','-m','120','-o',f'raw/{k}.glb',o['pbr_model']])
            for kk in ('rendered_image','generated_image'):
                if o.get(kk): subprocess.run(['curl','-s','-m','60','-o',f'raw/{k}-{kk}.img',o[kk]])
            done.add(k);print('done',k,flush=True)
        elif s in('failed','banned','expired','cancelled','unknown'):
            print('FAIL',k,s,flush=True);del st[k]
        else: active+=1
    json.dump(sorted(done),open('done.json','w'));json.dump(st,open('tasks.json','w'))
    for k,(p,f) in L.items():
        if active>=9: break
        if k in st: continue
        r=api('/task',{"type":"text_to_model","prompt":p+SUF,"negative_prompt":"people, text, ground plane, base platform, modern objects","texture":True,"pbr":True,"face_limit":f})
        if r.get('code')==0: st[k]=r['data']['task_id'];active+=1;print('sub',k,flush=True)
        else: break
    json.dump(st,open('tasks.json','w'))
    if len(done)==len(L): break
    time.sleep(15)
print('ALL',len(done),'/',len(L))
print(api('/user/balance'))
