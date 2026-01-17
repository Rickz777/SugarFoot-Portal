import { useState } from 'react';
import { Mail, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export const ContactSection = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [contactMethod, setContactMethod] = useState<'email' | 'whatsapp'>('email');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    if (contactMethod === 'whatsapp') {
      const encodedMessage = encodeURIComponent(
        `Olá! Meu nome é ${name}.\n\nEmail: ${email}\n\nMensagem: ${message}`
      );
      window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
    } else {
      const encodedSubject = encodeURIComponent('Contato via Portfolio');
      const encodedBody = encodeURIComponent(
        `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`
      );
      window.open(`mailto:?subject=${encodedSubject}&body=${encodedBody}`, '_blank');
    }

    toast({
      title: "Mensagem enviada!",
      description: contactMethod === 'whatsapp' 
        ? "Redirecionando para o WhatsApp..." 
        : "Abrindo seu cliente de email...",
    });

    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 px-4 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Entre em <span className="gradient-text">Contato</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tem um projeto em mente? Adoraria ouvir sobre ele. Entre em contato
            e vamos conversar!
          </p>
        </div>

        <div className="bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Nome
                </label>
                <Input
                  id="name"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Mensagem
              </label>
              <Textarea
                id="message"
                placeholder="Escreva sua mensagem aqui..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="bg-background min-h-[120px] resize-none"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium">
                Forma de contato preferida
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setContactMethod('email')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                    contactMethod === 'email'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-background hover:border-primary/50'
                  }`}
                >
                  <Mail className="w-5 h-5" />
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => setContactMethod('whatsapp')}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                    contactMethod === 'whatsapp'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-background hover:border-primary/50'
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full md:w-auto">
              <Send className="w-4 h-4 mr-2" />
              Enviar Mensagem
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
