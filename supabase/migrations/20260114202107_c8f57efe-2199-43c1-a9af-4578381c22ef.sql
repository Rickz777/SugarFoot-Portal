-- Criar tabela de projetos
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  project_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Habilitar RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Política de leitura pública (todos podem ver)
CREATE POLICY "Projects are viewable by everyone" 
ON public.projects 
FOR SELECT 
USING (true);

-- Política de inserção para usuários autenticados
CREATE POLICY "Authenticated users can create projects" 
ON public.projects 
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Política de atualização para usuários autenticados
CREATE POLICY "Authenticated users can update projects" 
ON public.projects 
FOR UPDATE 
TO authenticated
USING (true);

-- Política de deleção para usuários autenticados
CREATE POLICY "Authenticated users can delete projects" 
ON public.projects 
FOR DELETE 
TO authenticated
USING (true);

-- Criar bucket para assets dos projetos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project-assets', 'project-assets', true);

-- Políticas de storage - leitura pública
CREATE POLICY "Project assets are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'project-assets');

-- Políticas de storage - upload para autenticados
CREATE POLICY "Authenticated users can upload project assets" 
ON storage.objects 
FOR INSERT 
TO authenticated
WITH CHECK (bucket_id = 'project-assets');

-- Políticas de storage - update para autenticados
CREATE POLICY "Authenticated users can update project assets" 
ON storage.objects 
FOR UPDATE 
TO authenticated
USING (bucket_id = 'project-assets');

-- Políticas de storage - delete para autenticados
CREATE POLICY "Authenticated users can delete project assets" 
ON storage.objects 
FOR DELETE 
TO authenticated
USING (bucket_id = 'project-assets');