(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const login = el('login'), dashboard = el('dashboard'), notice = el('notice');
  const cfg = window.MR_PILOT_PANEL;
  if (!window.supabase?.createClient || !cfg?.url || !cfg?.key) {
    el('enter').disabled = true;
    notice.textContent = 'Painel indisponível. Recarregue a página e tente novamente.';
    return;
  }
  const client = window.supabase.createClient(cfg.url, cfg.key, {
    auth:{ storage:window.sessionStorage, persistSession:true, autoRefreshToken:true, detectSessionInUrl:false, storageKey:'meuritmo-owner-panel-v1' }
  });
  const f = new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'});
  let version = 0;
  const clear = () => {
    version += 1;
    dashboard.hidden = true;
    login.hidden = false;
    for (const id of ['accounts','signed','used','recent','coverage','updated','participants']) el(id).textContent = '';
  };
  const show = async () => {
    const requestVersion = version;
    const { data, error } = await client.rpc('mr_pilot_summary');
    if (requestVersion !== version) return;
    if (error) {
      if (error.code === '42501' || error.code === 'PGRST301') {
        clear();
        await client.auth.signOut({scope:'local'});
        notice.textContent = 'Esta conta não tem acesso ao painel.';
        return;
      }
      throw Error('summary_unavailable');
    }
    if (!data || !['registered','signed_in','real_usage','recent_usage'].every(key => Number.isSafeInteger(data[key]) && data[key]>=0)) throw Error('invalid_summary');
    el('accounts').textContent = 'Contas cadastradas: ' + data.registered + ' (sem contar a sua).';
    el('signed').textContent = data.signed_in;
    el('used').textContent = data.real_usage;
    el('recent').textContent = data.recent_usage;
    el('coverage').textContent = 'Ações recentes acompanhadas desde ' + f.format(new Date(data.tracking_since)) + '.';
    el('updated').textContent = 'Atualizado em ' + f.format(new Date(data.updated_at)) + ' (horário de Brasília).';
    const list = el('participants');
    list.replaceChildren();
    for (const person of data.participants || []) {
      const card = document.createElement('li');
      const name = document.createElement('strong');
      name.textContent = person.business_name || 'Nome do negócio não cadastrado';
      const phone = document.createElement('p');
      phone.textContent = 'WhatsApp: ' + (person.contact_phone || 'não cadastrado');
      const usage = document.createElement('p');
      usage.textContent = person.last_action_at ? 'Última ação: ' + f.format(new Date(person.last_action_at))
        : person.real_usage ? 'Usou o app; ainda não há data da última ação.'
        : person.signed_in ? 'Entrou; ainda não há ação registrada.' : 'Confirmou o e-mail; ainda não entrou.';
      card.append(name,phone,usage);
      list.append(card);
    }
    if (!list.childElementCount) {
      const empty = document.createElement('li');
      empty.textContent = 'Nenhum profissional com e-mail confirmado ainda.';
      list.append(empty);
    }
    login.hidden = true;
    dashboard.hidden = false;
    notice.textContent = '';
  };
  login.addEventListener('submit', async ev => {
    ev.preventDefault();
    version += 1;
    const button = el('enter');
    button.disabled = true;
    notice.textContent = 'Verificando acesso…';
    try {
      const {error} = await client.auth.signInWithPassword({email:el('email').value.trim(),password:el('password').value});
      if (error) {
        const messages = {email_not_confirmed:'Confirme o e-mail da sua conta antes de entrar.',invalid_credentials:'Confira o e-mail e a senha.'};
        notice.textContent = messages[error.code] || 'Não consegui verificar seu acesso. Tente novamente.';
      } else await show();
    } catch {
      notice.textContent = 'Não consegui carregar o painel. Tente novamente.';
    } finally { el('password').value = ''; button.disabled = false; }
  });
  el('refresh').addEventListener('click', async () => {
    el('refresh').disabled = true;
    notice.textContent = 'Atualizando…';
    try { await show(); } catch { notice.textContent = 'Não consegui atualizar. Os números abaixo são da última consulta.'; }
    finally { el('refresh').disabled = false; }
  });
  el('exit').addEventListener('click', async () => {
    clear();
    try { const {error} = await client.auth.signOut({scope:'local'}); if(error) throw error; notice.textContent = 'Você saiu do painel.'; }
    catch { window.sessionStorage.removeItem('meuritmo-owner-panel-v1'); window.location.reload(); }
  });
  (async () => {
    const startVersion = version;
    try { const {data} = await client.auth.getSession(); if(data?.session && startVersion === version) await show(); }
    catch { notice.textContent = 'Não consegui carregar o painel. Tente entrar novamente.'; }
  })();
})();
