import { siteConfig } from "@/lib/config";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function CtaSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-[1000px] mx-auto bg-primary text-on-primary rounded-lg p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
        {/* Background decorations */}
        <div className="absolute -top-10 -right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 relative z-10">
          ¡Inicia el viaje del lenguaje hoy!
        </h2>
        <p className="font-sans text-white/90 mb-10 text-lg relative z-10 max-w-xl mx-auto">
          Reserva una evaluación gratuita con nuestro equipo fonoaudiológico y
          asegura un cupo para el próximo periodo escolar.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <Button
            as="a"
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="lg"
          >
            <Icon name="chat" />
            Hablar por WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
