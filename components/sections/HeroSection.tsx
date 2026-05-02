import Image from "next/image";
import { siteConfig } from "@/lib/config";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:py-32">
      <div className="max-w-container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="z-10 text-center md:text-left">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-label-md mb-6 shadow-sm animate-fade-up">
            <Icon name="verified" className="mr-2 text-sm" filled />
            {siteConfig.tagline}
          </div>

          {/* Headline */}
          <h1 className="font-display text-display-lg text-on-surface mb-6 leading-tight animate-fade-up animation-delay-100">
            Cultivando el lenguaje,{" "}
            <span className="text-primary-container">sembrando futuro</span>
          </h1>

          {/* Description */}
          <p className="font-sans text-body-lg text-on-surface-variant mb-8 max-w-lg animate-fade-up animation-delay-200">
            {siteConfig.description}
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-up animation-delay-300">
            <Button
              as="a"
              href="#sedes"
              variant="outlined"
              size="lg"
            >
              Ver Sedes
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="organic-shape bg-tertiary-fixed absolute -inset-6 rotate-12 opacity-40 blur-xl" />
          <div className="relative rounded-xl overflow-hidden border-8 border-white shadow-2xl animate-float">
            <Image
              src="https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?w=900&q=85&auto=format&fit=crop"
              alt="Maestra leyendo a niños sentados en el suelo del jardín infantil"
              width={600}
              height={500}
              className="w-full h-[500px] object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-20 right-0 -z-10 opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-[300px] text-primary">
          nature
        </span>
      </div>
    </section>
  );
}
