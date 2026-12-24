-- Seed dos produtos SaaS do ecossistema (dados conhecidos; métricas/preços a ajustar)
insert into public.saas_products
  (slug,name,description,category,status,domain,vercel_url,repo_url,supabase_ref,supabase_url,monthly_price,yearly_price,lifetime_price,sort_order,social)
values
('pytrack','PyTrack','Plataforma de aprendizado de Python com trilhas, exercícios, IDE, comunidade e IA.','Educação','ativo',
  'www.pytrack.com.br','https://plataforma-python.vercel.app','https://github.com/estevam5s/analista-de-dados',null,null,
  19.00,182.00,0,1,'{"site":"https://www.pytrack.com.br"}'),
('gestaoze','GestãoZe','SaaS de gestão (estoque, financeiro, cardápio, equipe, IA) para restaurantes.','Gestão','ativo',
  'gestao.restpedacinhodoceu.com.br','https://gestao-peach.vercel.app','https://github.com/estevam5s/gestaoze','jiszhmiavuxfdoxsyewm','https://jiszhmiavuxfdoxsyewm.supabase.co',
  69.90,699.00,12997.00,2,'{}'),
('concurso','Aprovação Concurso Público','Plataforma de estudos e simulados para concursos públicos.','Educação','ativo',
  null,'https://aprovacao-concurso-publico.vercel.app',null,'ahinfcvd',null,
  0,0,0,3,'{}'),
('zentrya','Zentrya CRM','CRM completo para gestão de clientes, pipeline e vendas.','CRM','ativo',
  null,'https://zentrya-crm.vercel.app',null,'nnnddemktbopffxvqjle','https://nnnddemktbopffxvqjle.supabase.co',
  0,0,0,4,'{}'),
('financeiro','Financial Analytics','SaaS de análise financeira e indicadores.','Financeiro','desenvolvimento',
  null,null,null,'trpfgxwu',null,
  0,0,0,5,'{}'),
('scrum','Scrum Master','Gestão ágil multi-equipe (Scrum/Kanban) com billing por equipe.','Produtividade','desenvolvimento',
  null,null,null,null,null,
  135.00,1296.00,0,6,'{}'),
('linkone','LinkOne','Link-in-bio: página pública de links personalizável.','Marketing','desenvolvimento',
  null,null,null,'pteoztlq','https://pteoztlq.supabase.co',
  0,0,0,7,'{}')
on conflict (slug) do update set
  name=excluded.name, description=excluded.description, category=excluded.category, status=excluded.status,
  domain=excluded.domain, vercel_url=excluded.vercel_url, repo_url=excluded.repo_url,
  supabase_ref=excluded.supabase_ref, supabase_url=excluded.supabase_url,
  monthly_price=excluded.monthly_price, yearly_price=excluded.yearly_price, lifetime_price=excluded.lifetime_price,
  sort_order=excluded.sort_order, social=excluded.social;

-- Variáveis/acessos (config não-secreta; service_role/keys ficam fora por segurança)
insert into public.saas_env_vars (product_id, key, value, category, is_secret)
select p.id, 'SUPABASE_URL', p.supabase_url, 'supabase', false
from public.saas_products p where p.supabase_url is not null
on conflict do nothing;
insert into public.saas_env_vars (product_id, key, value, category, is_secret)
select p.id, 'SUPABASE_REF', p.supabase_ref, 'supabase', false
from public.saas_products p where p.supabase_ref is not null
on conflict do nothing;
