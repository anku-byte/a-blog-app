
export default function Footer() {
  return (
    <footer className="bg-black bg-opacity-60 text-white text-center py-6 mt-12 ">
      <p className="text-sm ">
        © {new Date().getFullYear()} <span className="font-semibold">BlogWorld</span> — Made with 💖 by <span className="text-emerald-400">Ankita</span>
      </p>
    </footer>
  );
}
