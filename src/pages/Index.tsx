import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/HeroSection';
import { ProjectsGrid } from '@/components/ProjectsGrid';
import { ContactSection } from '@/components/ContactSection';
import sugarfootLogo from '@/assets/sugarfoot-logo.png';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src={sugarfootLogo} alt="SugarFoot" className="w-10 h-10" />
            <span className="text-xl font-bold gradient-text">SugarFoot</span>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link to="/admin">
              <Settings className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <HeroSection />

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meus <span className="gradient-text">Projetos</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Uma coleção de Micro-SaaS e aplicações que desenvolvi para resolver
              problemas específicos.
            </p>
          </div>

          <ProjectsGrid />
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} SugarFoot. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
