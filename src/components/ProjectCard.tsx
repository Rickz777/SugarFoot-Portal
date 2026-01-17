import { ExternalLink, Folder } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Project } from '@/hooks/useProjects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group glass-card overflow-hidden transition-all duration-300 hover:border-primary/50 hover:glow-primary animate-fade-in">
      <div className="aspect-video relative overflow-hidden bg-muted">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Folder className="w-16 h-16 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        {project.description && (
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {project.description}
          </p>
        )}
        
        {project.project_url && (
          <Button
            variant="outline"
            size="sm"
            className="w-full group/btn"
            onClick={() => window.open(project.project_url!, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2 transition-transform group-hover/btn:translate-x-1" />
            Visitar Projeto
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
