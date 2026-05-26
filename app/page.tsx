"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  Building2,
  Home as HomeIcon,
  Sparkles,
  BrushCleaning,
  ShieldCheck,
  Clock3,
  Star,
  Users,
} from "lucide-react";

const services = [
  {
    title: "Limpieza de Oficinas",
    icon: Building2,
    description:
      "Espacios corporativos impecables y desinfectados profesionalmente.",
  },

  {
    title: "Limpieza de Hogares",
    icon: HomeIcon,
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

const stats = [
  {
    title: "250+",
    subtitle: "Servicios realizados",
    icon: ShieldCheck,
  },

  {
    title: "98%",
    subtitle: "Clientes satisfechos",
    icon: Star,
  },

  {
    title: "24/7",
    subtitle: "Atención rápida",
    icon: Clock3,
  },

  {
    title: "100+",
    subtitle: "Clientes frecuentes",
    icon: Users,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)]" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <a href="#" className="flex items-center gap-4">

            <Image
              src="/logo.png"
              alt="Urban Clean Logo"
              width={55}
              height={55}
            />

            <h1 className="text-white text-2xl font-extrabold tracking-[0.3em]">
              URBAN CLEAN
            </h1>

          </a>

          <ul className="hidden md:flex gap-8 text-gray-300">

            <li>
              <a href="#inicio" className="hover:text-white transition">
                Inicio
              </a>
            </li>

            <li>
              <a href="#servicios" className="hover:text-white transition">
                Servicios
              </a>
            </li>

            <li>
              <a href="#galeria" className="hover:text-white transition">
                Galería
              </a>
            </li>

            <li>
              <a href="#contacto" className="hover:text-white transition">
                Contacto
              </a>
            </li>

          </ul>

        </div>

      </nav>

      {/* HERO */}
      <section
        id="inicio"
        className="relative flex flex-col items-center justify-center h-screen text-center px-6"
      >

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >

          <Image
            src="/logo.png"
            alt="Urban Clean"
            width={180}
            height={180}
            className="mb-8"
          />

          <h1 className="text-6xl md:text-8xl font-extrabold tracking-[0.3em]">
            URBAN CLEAN
          </h1>

        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-gray-400 text-xl md:text-2xl"
        >
          Limpieza Profesional
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 flex gap-4 flex-wrap justify-center"
        >

          <a
            href="https://wa.me/51999999999"
            target="_blank"
            className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300"
          >
            Cotizar Ahora
          </a>

          <a
            href="#servicios"
            className="border border-white px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition duration-300"
          >
            Ver Servicios
          </a>

        </motion.div>

      </section>

      {/* STATS */}
      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center"
              >

                <Icon size={50} className="mx-auto mb-6" />

                <h3 className="text-5xl font-bold">
                  {stat.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {stat.subtitle}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>

      {/* SERVICES */}
      <section
        id="servicios"
        className="relative py-32 px-6 bg-[#0a0a0a]"
      >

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
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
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

                </motion.div>
              );
            })}

          </div>

        </div>

      </section>

      {/* GALLERY */}
      <section
        id="galeria"
        className="py-32 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <h2 className="text-5xl font-bold">
              Antes y Después
            </h2>

            <p className="text-gray-400 mt-6 text-lg">
              Resultados reales de nuestros servicios.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/gallery/antes1.jpg"
                alt="Antes"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/gallery/despues1.jpg"
                alt="Después"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contacto"
        className="py-32 px-6 bg-[#0a0a0a]"
      >

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-5xl font-bold">
            Contáctanos
          </h2>

          <p className="mt-6 text-gray-400 text-lg">
            Solicita una cotización rápida por WhatsApp.
          </p>

          <a
            href="https://wa.me/51999999999"
            target="_blank"
            className="inline-block mt-10 bg-green-500 px-10 py-5 rounded-2xl text-white font-bold hover:scale-105 transition duration-300"
          >
            Ir a WhatsApp
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500">
        © 2026 Urban Clean — Todos los derechos reservados
      </footer>

    </main>
  );
}