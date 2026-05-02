import Image from "next/image";
import { campuses, siteConfig } from "@/lib/config";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";

export default function CampusSection() {
  return (
    <section id="sedes" className="py-24 bg-surface">
      <div className="max-w-container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="font-display text-headline-lg mb-4 text-on-surface">
              Ubicaciones en Puerto Montt
            </h2>
            <p className="font-sans text-body-md text-on-surface-variant">
              Contamos con dos sedes modernas y equipadas para la mejor
              experiencia educativa.
            </p>
          </div>
          <div className="flex items-center gap-2 text-primary-container font-bold bg-primary-fixed/30 px-4 py-2 rounded-full whitespace-nowrap">
            <Icon name="near_me" />
            <span>Sedes en Puerto Montt y Alerce</span>
          </div>
        </div>

        {/* Campus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {campuses.map((campus) => (
            <div
              key={campus.id}
              className="group relative bg-surface-container-low rounded-lg overflow-hidden border border-outline-variant/50 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <Image
                  src={campus.image}
                  alt={campus.name}
                  width={600}
                  height={338}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Badge + Address */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`px-4 py-1 ${campus.labelBg} ${campus.labelText} rounded-full text-xs font-bold`}
                  >
                    {campus.label}
                  </span>
                  <div className="flex items-center text-on-surface-variant text-sm">
                    <Icon name="location_on" className="text-sm mr-1" />
                    {campus.address}
                  </div>
                </div>

                {/* Name */}
                <h3 className="font-display text-headline-md mb-2 text-on-surface">
                  {campus.name}
                </h3>

                {/* Description */}
                <p className="font-sans text-body-md text-on-surface-variant mb-6">
                  {campus.description}
                </p>

                {/* WhatsApp CTA */}
                <Button
                  as="a"
                  href={siteConfig.whatsappUrl}
                  variant="whatsapp"
                  className="w-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="chat" />
                  Hablar por WhatsApp
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
