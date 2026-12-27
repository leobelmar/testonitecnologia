DROP POLICY IF EXISTS "PerfisPermissao: todos autenticados podem ver" ON public.perfis_permissao;
CREATE POLICY "PerfisPermissao: ver proprio ou gestores"
ON public.perfis_permissao
FOR SELECT
TO authenticated
USING (
  id = (SELECT p.perfil_permissao_id FROM public.profiles p WHERE p.user_id = (SELECT auth.uid()) LIMIT 1)
  OR (SELECT public.is_admin())
  OR (SELECT public.has_module_permission('usuarios', 'leitura'))
  OR (SELECT public.has_module_permission('configuracoes', 'leitura'))
);

DROP POLICY IF EXISTS "PermissoesModulo: todos autenticados podem ver" ON public.permissoes_modulo;
CREATE POLICY "PermissoesModulo: ver proprio ou gestores"
ON public.permissoes_modulo
FOR SELECT
TO authenticated
USING (
  perfil_id = (SELECT p.perfil_permissao_id FROM public.profiles p WHERE p.user_id = (SELECT auth.uid()) LIMIT 1)
  OR (SELECT public.is_admin())
  OR (SELECT public.has_module_permission('configuracoes', 'leitura'))
);

DROP POLICY IF EXISTS "Arquivos Storage: download publico" ON storage.objects;