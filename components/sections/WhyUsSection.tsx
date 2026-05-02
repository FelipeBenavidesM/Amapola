import Image from "next/image";
import { whyUs } from "@/lib/config";
import Icon from "@/components/ui/Icon";

export default function WhyUsSection() {
  return (
    <section id="info" className="py-24 bg-surface-container-low">
      <div className="max-w-container mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
        {/* Text Content */}
        <div className="md:w-1/2">
          <h2 className="font-display text-headline-lg mb-8 text-on-surface">
            ¿Por qué elegir Escuela Amapola?
          </h2>

          <ul className="space-y-6">
            {whyUs.map((item) => (
              <li key={item.id} className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-full ${item.bgColor} flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <Icon name={item.icon} className={item.iconColor} filled />
                </div>

                {/* Text */}
                <div>
                  <h4 className="font-display text-lg font-semibold mb-1 text-on-surface">
                    {item.title}
                  </h4>
                  <p className="font-sans text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Image */}
        <div className="md:w-1/2 relative">
          <div className="absolute inset-0 bg-secondary/10 organic-shape -rotate-6 blur-2xl" />
          <Image
            src="https://images.unsplash.com/photo-1636202339022-7d67f7447e3a?w=900&q=85&auto=format&fit=crop"
            alt="Niños sentados en sala de clases con maestra"
            width={600}
            height={450}
            className="rounded-lg shadow-xl relative z-10 w-full"
          />
        </div>
      </div>
    </section>
  );
}
