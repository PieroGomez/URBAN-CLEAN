import { Building2, Home, Sparkles, BrushCleaning } from "lucide-react";

const services = [
  {
    title: "Limpieza de Oficinas",
    icon: Building2,
    description:
      "Espacios corporativos impecables y desinfectados profesionalmente.",
  },

  {
    title: "Limpieza de Hogares",
    icon: Home,
    description:
      "Servicio completo para departamentos, casas y condominios.",
  },

  {
    title: "Desinfección",
    icon: Sparkles,
    description:
      "Eliminación de bacterias y limpieza profunda de ambientes.",
  },

  {
    title: "Post Construcción",
    icon: BrushCleaning,
    description:
      "Retiro de polvo, residuos y limpieza final de obra.",
  },
];

export default function Services() {
  return (
    <section className="py-32 px-6 bg-[#0a0a0a]">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <h2 className="text-5xl font-bold">
            Nuestros Servicios
          </h2>

          <p className="text-gray-400 mt-6 text-lg">
            Soluciones profesionales para hogares y empresas.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white hover:text-black transition duration-500 group"
              >

                <Icon
                  size={50}
                  className="mb-6 text-white group-hover:text-black transition"
                />

                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 group-hover:text-gray-700 transition">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}