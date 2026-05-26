export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-white text-2xl font-extrabold tracking-[0.3em]">
          URBAN CLEAN
        </h1>

        <ul className="hidden md:flex gap-8 text-gray-300">
          <li className="hover:text-white cursor-pointer transition">
            Inicio
          </li>

          <li className="hover:text-white cursor-pointer transition">
            Servicios
          </li>

          <li className="hover:text-white cursor-pointer transition">
            Nosotros
          </li>

          <li className="hover:text-white cursor-pointer transition">
            Contacto
          </li>
        </ul>

      </div>

    </nav>
  );
}