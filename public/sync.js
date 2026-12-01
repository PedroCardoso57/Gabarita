/* Account synchronization uses version checks to prevent concurrent overwrites. */
(() => {
 let snapshotKey = 'orbita.sync.base.v1';
 let base = null, version = 0, timer, sending = false, ready = false, stopped = false, connecting = false, offline = false;
 // Última conta que entrou neste aparelho; permite estudar sem internet com o progresso salvo localmente.
 const lastUserKey = 'orbita.sync.lastUser';
 let status = document.createElement('div');
 status.className = 'sync-status';
 status.setAttribute('role', 'status');
 document.body.prepend(status);
 const originalSave = save;
 const clone = value => value === undefined ? undefined : JSON.parse(JSON.stringify(value));
 const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
 const plain = value => value && typeof value === 'object' && !Array.isArray(value);
 function merge(baseValue, local, remote, path = '') {
  if (same(local,baseValue)) return clone(remote);
  if (same(remote,baseValue) || same(local,remote)) return clone(local);
  if (path === 'logs' && Array.isArray(local) && Array.isArray(remote)) {
   const all = new Map();
   for (const entry of [...remote,...local]) {
    const id = JSON.stringify([entry.date,entry.id,entry.practice]);
    const old = all.get(id);
    if (!old || (entry.answers?.length || 0) > (old.answers?.length || 0)) all.set(id,entry);
   }
   return [...all.values()];
  }
  if ((plain(local) || local === undefined) && (plain(remote) || remote === undefined) && (plain(baseValue) || baseValue == null)) {
   const result = {};
   for (const k of new Set([...Object.keys(baseValue || {}),...Object.keys(local || {}),...Object.keys(remote || {})])) {
    const v = merge(baseValue?.[k],local?.[k],remote?.[k],path ? path+'.'+k : k);
    if (v !== undefined) result[k] = v;
   }
   return result;
  }
  throw new Error('conflict');
 }
 function label(message){status.textContent=message}
 function persistBase(){localStorage.setItem(snapshotKey,JSON.stringify({version,data:base}))}
 function persistLocal(){originalSave()}
 function schedule(){if(!ready || stopped)return;label('Salvando na conta…');clearTimeout(timer);timer=setTimeout(flush,700)}
 const rawSave = save;
 save = function(){rawSave();schedule()};
 async function getRemote(){
  const {data:identity,error:authError}=await window.authClient.auth.getUser();
  if(authError?.name==='AuthRetryableFetchError')throw new Error('network');
  if(authError||!identity.user)throw new Error('signin');
  const {data:row,error}=await window.authClient.from('gabarita_progress').select('version,data').eq('user_id',identity.user.id).maybeSingle();
  if(error)throw new Error('network');
  return {version:row?.version||0,data:row?.data||null,user:{id:identity.user.id,name:identity.user.user_metadata?.full_name||'',email:identity.user.email||''}};
 }
 async function putRemote(expected,data){
  const {data:identity,error:authError}=await window.authClient.auth.getUser();
  if(authError||!identity.user)throw new Error('signin');
  let result;
  if(expected===0)result=await window.authClient.from('gabarita_progress').insert({user_id:identity.user.id,version:1,data}).select('version').maybeSingle();
  else result=await window.authClient.from('gabarita_progress').update({version:expected+1,data}).eq('user_id',identity.user.id).eq('version',expected).select('version').maybeSingle();
  if(result.error?.code==='23505'||(!result.error&&!result.data))return {ok:false,status:409};
  if(result.error)throw new Error('network');
  return {ok:true,status:200,json:async()=>({version:result.data.version})};
 }

 function showConflict(){
  stopped=true;
  label('Alterações diferentes foram encontradas nos dois aparelhos. O progresso deste aparelho está preservado. Abra o outro aparelho e termine a sincronização antes de continuar.');
 }
 async function flush(){
  if(sending||stopped||!ready)return;
  sending=true;
  try {
   for(let attempt=0;attempt<4;attempt++){
    const local=clone(db);
    const response=await putRemote(version,local);
    if(response.status===409){
     const remote=await getRemote();
     const merged=merge(base,local,remote.data);
     const pending=merge(local,clone(db),merged);
     base=clone(remote.data);version=remote.version;db=pending;persistBase();persistLocal();continue;
    }
    if(!response.ok)throw new Error('network');
    const result=await response.json();
    base=local;version=result.version;persistBase();
    if(!same(db,local)){continue}
    label('Progresso salvo na conta');
    return;
   }
   throw new Error('network');
  }catch(error){
   if(error.message==='conflict')showConflict();
   else {label('Sem conexão com a conta. Progresso salvo neste aparelho; aguardando sincronização.');setTimeout(schedule,5000)}
  }finally{sending=false;if(ready&&!stopped&&!same(base,db))setTimeout(schedule,1000)}
 }
 window.importarHistorico=function(){
  const overlay=document.createElement('div');overlay.className='sync-overlay';document.body.append(overlay);
  overlay.innerHTML='<div class="signin-card"><h2>Importar meus estudos</h2><p>Na versão anterior, entre na conta que usava, abra o link abaixo e salve a página como arquivo JSON. Depois selecione o arquivo aqui. Importe apenas os seus dados.</p><p>Acesse a versão anterior em outra aba para baixar seu histórico.</p><label>Arquivo de progresso<input type="file" id="import-file" accept="application/json,.json"></label><p id="import-message" role="status"></p><button class="primary" id="confirm-file">Importar</button><button class="flash-choice" id="cancel-file">Cancelar</button></div>';
  overlay.querySelector('#cancel-file').onclick=()=>overlay.remove();
  overlay.querySelector('#confirm-file').onclick=async()=>{const file=overlay.querySelector('#import-file').files?.[0],message=overlay.querySelector('#import-message');if(!file||file.size>1000000){message.textContent='Escolha um arquivo JSON válido de até 1 MB.';return}try{const object=JSON.parse(await file.text());const incoming=object?.data??object;if(!incoming||!Array.isArray(incoming.logs)||!incoming.skills||typeof incoming.skills!=='object'||Array.isArray(incoming.skills))throw new Error('invalid');const content=clone(incoming);delete content.profileName;const merged=merge({logs:[],skills:{},session:null,pref:'Ambas'},clone(db),content);db=merged;save();render();overlay.remove()}catch(error){message.textContent=error.message==='conflict'?'Há estudos diferentes nas duas versões. Nada foi substituído; peça ajuda para fazer a importação.':'Não foi possível ler um histórico válido nesse arquivo.'}};
 };
 async function initialize(){
  if(connecting||ready||stopped)return;
  connecting=true;
  label('Conectando à sua conta…');
  const overlay=document.createElement('div');overlay.className='sync-overlay';overlay.textContent='Carregando seu progresso…';document.body.append(overlay);
  try {
   const remote=await getRemote();
   if(!remote.user?.id)throw new Error('identity');

   // Cada conta usa chaves próprias, inclusive ao trocar de usuário no mesmo aparelho.
   key='orbita.studies.user.'+encodeURIComponent(remote.user.id);
   snapshotKey='orbita.sync.base.user.'+encodeURIComponent(remote.user.id);
   accountDisplayName=String(remote.user.name||'').trim();
   const stored=localStorage.getItem(key);
   const previous=JSON.parse(localStorage.getItem(snapshotKey)||'null');
   const local=stored ? JSON.parse(stored) : {logs:[],skills:{},session:null,pref:'Ambas'};
   const previousBase=previous?.data ?? null;
   db=remote.data ? (previous ? merge(previousBase,local,remote.data) : stored ? merge({logs:[],skills:{},session:null,pref:'Ambas'},local,remote.data) : clone(remote.data)) : local;

   // O nome do histórico antigo não identifica a conta autenticada.
   accountDisplayName=accountDisplayName||String(remote.user.email||'').split('@')[0]||'Estudante';
   base=clone(remote.data);version=remote.version;
   persistBase();persistLocal();render();ready=true;offline=false;
   localStorage.setItem(lastUserKey,JSON.stringify({id:remote.user.id,name:accountDisplayName}));
   if(!same(db,base))schedule();else label('Progresso salvo na conta');
  }catch(error){
   if(error.message==='conflict')showConflict();
   else if(error.message==='signin'){label('Entre na sua conta para continuar.');telaLogin(overlay,()=>{overlay.remove();initialize()});return}
   else if(startOffline()){overlay.remove()}
   else {label('Não foi possível conectar à conta.');overlay.innerHTML='<div class="signin-card"><h2>Não foi possível conectar</h2><p>Confira sua conexão para carregar o progresso da sua conta com segurança.</p><a class="primary" href="/" target="_top">Tentar novamente</a></div>'}
  }finally{connecting=false;if(ready || stopped)overlay.remove()}
 }
 // Sem conexão: abre o progresso salvo neste aparelho, desde que a mesma conta ainda esteja conectada nele.
 // Nada é enviado à conta até a conexão voltar; aí initialize() mescla as mudanças como em qualquer acesso.
 function startOffline(){
  try{
   const last=JSON.parse(localStorage.getItem(lastUserKey)||'null');
   const hasSession=Object.keys(localStorage).some(k=>/^sb-.+-auth-token$/.test(k));
   const userKey=last?.id?'orbita.studies.user.'+encodeURIComponent(last.id):null;
   const stored=userKey&&localStorage.getItem(userKey);
   if(!hasSession||!stored)return false;
   key=userKey;snapshotKey='orbita.sync.base.user.'+encodeURIComponent(last.id);
   accountDisplayName=String(last.name||'').trim()||'Estudante';
   db=JSON.parse(stored);render();offline=true;
   label('Sem internet. Seu progresso fica salvo neste aparelho e vai para a conta quando a conexão voltar.');
   return true;
  }catch{return false}
 }
 window.addEventListener('online',()=>{if(ready)schedule();else if(offline)initialize()});
 window.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&offline&&!ready&&navigator.onLine)initialize()});
 window.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ready&&!stopped){
  getRemote().then(remote=>{if(remote.version!==version&&!sending){db=merge(base,clone(db),remote.data);base=clone(remote.data);version=remote.version;persistBase();persistLocal();render();if(!same(db,base))schedule()}}).catch(()=>{});
 }});
 initialize();
})();

