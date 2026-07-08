import { Swords } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-zinc-800/70 bg-zinc-950/70 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex cursor-pointer items-center gap-3">
          <div className="rounded-lg bg-violet-600/15 p-2">
            <Swords className="h-6 w-6 text-violet-500" />
          </div>

          <h1 className="select-none text-2xl font-extrabold tracking-wide">
            LEECO
            <span className="text-violet-500">WAR</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 text-sm font-medium text-zinc-300 md:flex">
          <button className="transition duration-200 hover:text-violet-400">
            How it Works
          </button>

          <button className="transition duration-200 hover:text-violet-400">
            About
          </button>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-zinc-700 px-4 py-2 transition-all duration-200 hover:border-violet-500 hover:bg-violet-600/10 hover:text-violet-400"
          >
            GitHub
          </a>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;