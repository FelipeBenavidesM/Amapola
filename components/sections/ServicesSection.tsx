import { services } from "@/lib/config";
import Icon from "@/components/ui/Icon";

export default function ServicesSection() {
  return (
    <section id="servicios" className="bg-surface-container-low py-24">
      <div className="max-w-container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="font-display text-headline-lg mb-4 text-on-surface">
            Nuestros Servicios Especializados
          </h2>
          <p className="font-sans text-body-md text-on-surface-variant max-w-2xl mx-auto">
            Un enfoque integral para potenciar las habilidades comunicativas y
            el bienestar de cada estudiante.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-surface p-8 rounded-lg shadow-sm border border-outline-variant/30 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`w-20 h-20 ${service.bgColor} flex items-center justify-center rounded-full mx-auto mb-6`}
              >
                <Icon name={service.icon} className={`${service.iconColor} text-4xl`} />
              </div>

              {/* Content */}
              <h3 className="font-display text-headline-md mb-3 text-on-surface">
                {service.title}
              </h3>
              <p className="font-sans text-body-md text-on-surface-variant">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
