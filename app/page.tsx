"use client";

import { useState } from "react";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import {
  Building2,
  Home as HomeIcon,
  Sparkles,
  BrushCleaning,
  ShieldCheck,
  Clock3,
  Star,
  Users,
  Menu,
  X,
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
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)]" />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LOGO */}
          <a href="#inicio" className="flex items-center gap-4">

            <Image
              src="/logo.png"
              alt="Urban Clean Logo"
              width={55}
              height={55}
            />

            <h1 className="text-white text-xl md:text-2xl font-extrabold tracking-[0.3em]">
              URBAN CLEAN
            </h1>

          </a>

          {/* DESKTOP MENU */}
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
              <a href="#testimonios" className="hover:text-white transition">
                Testimonios
              </a>
            </li>

            <li>
              <a href="#contacto" className="hover:text-white transition">
                Contacto
              </a>
            </li>

          </ul>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>

          {menuOpen && (

            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="md:hidden bg-black border-t border-white/10"
            >

              <div className="flex flex-col p-6 gap-6 text-lg">

                <a
                  href="#inicio"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gray-400"
                >
                  Inicio
                </a>

                <a
                  href="#servicios"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gray-400"
                >
                  Servicios
                </a>

                <a
                  href="#galeria"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gray-400"
                >
                  Galería
                </a>

                <a
                  href="#testimonios"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gray-400"
                >
                  Testimonios
                </a>

                <a
                  href="#contacto"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gray-400"
                >
                  Contacto
                </a>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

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

          <h1 className="text-5xl md:text-8xl font-extrabold tracking-[0.2em]">
            URBAN CLEAN
          </h1>

        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-gray-400 text-lg md:text-2xl"
        >
          Limpieza Profesional
        </motion.p>

        {/* HERO BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 flex gap-4 flex-wrap justify-center"
        >

          <a
            href="https://wa.me/51999999999"
            target="_blank"
            className="bg-green-500 text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition duration-300"
          >
            WhatsApp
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

      {/* TESTIMONIALS */}
      <section
        id="testimonios"
        className="py-32 px-6 bg-[#0f0f0f]"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <h2 className="text-5xl font-bold">
              Lo que dicen nuestros clientes
            </h2>

            <p className="text-gray-400 mt-6 text-lg">
              Opiniones reales sobre nuestros servicios.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >

              <div className="text-yellow-400 text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-300 leading-8">
                “Excelente servicio, dejaron mi oficina impecable y fueron muy puntuales.”
              </p>

              <h4 className="mt-6 font-bold text-xl">
                Carlos R.
              </h4>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >

              <div className="text-yellow-400 text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-300 leading-8">
                “Muy profesionales y rápidos. Mi departamento quedó como nuevo.”
              </p>

              <h4 className="mt-6 font-bold text-xl">
                Andrea M.
              </h4>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >

              <div className="text-yellow-400 text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-300 leading-8">
                “La mejor experiencia que tuve con una empresa de limpieza.”
              </p>

              <h4 className="mt-6 font-bold text-xl">
                Mariana T.
              </h4>

            </motion.div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contacto"
        className="py-32 px-6 bg-[#0a0a0a]"
      >

        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Solicita una Cotización
            </h2>

            <p className="text-gray-400 mt-6 text-lg">
              Déjanos tus datos y nos pondremos en contacto contigo.
            </p>

          </div>

          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-10 space-y-6"
          >

            <input
              type="text"
              placeholder="Nombre Completo"
              className="w-full bg-black border border-white/10 rounded-2xl p-5 outline-none focus:border-white transition"
            />

            <input
              type="tel"
              placeholder="Número de Teléfono"
              className="w-full bg-black border border-white/10 rounded-2xl p-5 outline-none focus:border-white transition"
            />

            <input
              type="text"
              placeholder="Tipo de Servicio"
              className="w-full bg-black border border-white/10 rounded-2xl p-5 outline-none focus:border-white transition"
            />

            <textarea
              placeholder="Escribe aquí los detalles..."
              rows={6}
              className="w-full bg-black border border-white/10 rounded-2xl p-5 outline-none focus:border-white transition"
            />

            <button
              type="submit"
              className="w-full bg-white text-black py-5 rounded-2xl font-bold hover:scale-[1.02] transition duration-300"
            >
              Enviar Solicitud
            </button>

          </motion.form>

        </div>

      </section>

      {/* MAP */}
      <section className="py-32 px-6 bg-[#0f0f0f]">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Nuestra Ubicación
            </h2>

            <p className="text-gray-400 mt-6 text-lg">
              Atención profesional en tu zona.
            </p>

          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d488.1134747198152!2d-77.10813533034441!3d-11.841727528563009!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d5bc6021b983%3A0x26ca972f316ea691!2sTerno%20Manuel!5e0!3m2!1ses-419!2spe!4v1779769999004!5m2!1ses-419!2spe"
              width="100%"
              height="500"
              loading="lazy"
              className="w-full"
            />

          </div>

        </div>

      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href="https://wa.me/51999999999"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 transition duration-300 p-5 rounded-full shadow-2xl hover:scale-110"
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="white"
          viewBox="0 0 24 24"
        >
          <path d="M20.52 3.48A11.79 11.79 0 0 0 12.04 0C5.52 0 .22 5.3.22 11.82c0 2.08.54 4.12 1.58 5.93L0 24l6.42-1.68a11.8 11.8 0 0 0 5.62 1.43h.01c6.52 0 11.82-5.3 11.82-11.82 0-3.15-1.23-6.11-3.35-8.45ZM12.05 21.3h-.01a9.43 9.43 0 0 1-4.8-1.31l-.34-.2-3.81 1 1.02-3.71-.22-.38a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43Zm5.17-7.06c-.28-.14-1.64-.8-1.9-.9-.25-.1-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.31.21-.59.07-.28-.14-1.17-.43-2.23-1.36-.82-.73-1.38-1.63-1.54-1.9-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.5.14-.16.18-.28.28-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.84-2.03-.22-.52-.45-.45-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.28-.96.94-.96 2.28 0 1.34.98 2.64 1.11 2.82.14.18 1.92 2.94 4.66 4.12.65.28 1.16.45 1.56.58.65.21 1.24.18 1.7.11.52-.08 1.64-.67 1.87-1.31.23-.64.23-1.18.16-1.3-.07-.12-.25-.2-.52-.34Z"/>
        </svg>

      </a>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500">
        © 2026 Urban Clean — Todos los derechos reservados
      </footer>

    </main>
  );
}