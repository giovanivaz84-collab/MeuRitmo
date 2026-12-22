'use strict';
(()=>{
 const $=id=>document.getElementById(id),status=$('status');
 document.querySelectorAll('[data-password]').forEach(button=>{
  button.addEventListener('click',()=>{
   const input=$(button.dataset.password),visible=input.type==='password';
   input.type=visible?'text':'password';
   button.setAttribute('aria-pressed',String(visible));
   button.setAttribute('aria-label',(visible?'Ocultar ':'Mostrar ')+(input.id==='password'?'nova senha':'confirmação da senha'));
   button.title=button.getAttribute('aria-label');
  });
 });
 const hash=new URLSearchParams(location.hash.slice(1));
 const recovering=hash.get('type')==='recovery'||new URLSearchParams(location.search).has('code');
 const invalid=hash.has('error');
 const cfg=window.MEURITMO_CONFIG;
 if(!cfg||!window.supabase){status.textContent='Não foi possível carregar. Recarregue a página.';return;}
 const client=window.supabase.createClient(cfg.supabaseUrl,cfg.supabasePublishableKey,{auth:{detectSessionInUrl:true,persistSession:false,autoRefreshToken:false}});
 let recoveryReady=false;
 if(recovering){$('request').hidden=true;$('intro').textContent='Validando seu link…';}
 if(invalid){history.replaceState(null,'',location.pathname);status.textContent='Este link expirou ou já foi utilizado. Solicite outro abaixo.';}
 const showReset=()=>{recoveryReady=true;history.replaceState(null,'',location.pathname);$('request').hidden=true;$('reset').hidden=false;$('title').textContent='Crie sua nova senha';$('intro').textContent='Use pelo menos 8 caracteres. Escolha uma senha que só você conhece.';};
 client.auth.onAuthStateChange((event,session)=>{
  if(event==='PASSWORD_RECOVERY'&&session)showReset();
 });
 client.auth.getSession().then(({data,error})=>{
  if(!recovering||recoveryReady)return;
  // A validated session may arrive before the recovery event is delivered.
  if(data?.session&&!error){showReset();return;}
  history.replaceState(null,'',location.pathname);$('request').hidden=false;$('intro').textContent='Solicite um novo link para recuperar seu acesso.';status.textContent=error?'Não foi possível validar este link.':'Este link expirou ou já foi utilizado.';
 });
 $('request').addEventListener('submit',async e=>{
  e.preventDefault();const b=e.submitter;b.disabled=true;status.textContent='Enviando…';
  try{const {error}=await client.auth.resetPasswordForEmail($('email').value.trim(),{redirectTo:location.origin+'/recovery.html'});if(error)throw error;status.textContent='Se houver uma conta com esse e-mail, você receberá um link. Confira também o spam.';}catch(_){status.textContent='Não foi possível enviar agora. Aguarde um pouco e tente novamente.';}finally{b.disabled=false;}
 });
 $('reset').addEventListener('submit',async e=>{
  e.preventDefault();if(!recoveryReady)return;
  if(!$('password').value.trim()||$('password').value.length<8){status.textContent='Use pelo menos 8 caracteres. A senha não pode ser composta apenas por espaços.';return;}
  if($('password').value!==$('confirm').value){status.textContent='As senhas precisam ser iguais.';return;}
  const b=e.submitter;b.disabled=true;status.textContent='Salvando…';
  try{const {error}=await client.auth.updateUser({password:$('password').value});if(error)throw error;await client.auth.signOut();recoveryReady=false;$('reset').reset();$('reset').hidden=true;$('title').textContent='Senha atualizada!';$('intro').textContent='Agora você pode voltar e entrar no MeuRitmo com sua nova senha.';status.textContent='';}catch(_){status.textContent='Não foi possível atualizar. Use uma senha diferente ou solicite um novo link.';}finally{b.disabled=false;}
 });
})();
