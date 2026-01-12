import logo from '../assets/barrilux-logo-white.png';

const navItems = [
  { label: 'Main', active: true },
  { label: 'Products' },
  { label: 'Barrilux Mirror' },
  { label: 'Special Projects' },
  { label: 'Photo Gallery' },
  { label: 'Technical Specs' },
  { label: 'Contact Us' }
];

export default function Navbar() {
  return (
    <div className="bg-white shadow-card">
      <div className="flex justify-end px-10 pt-4">
        <button className="text-[10px] uppercase tracking-[0.35em] text-neutral-400">
          PDF
        </button>
      </div>
      <div className="px-8 pb-8">
        <div className="text-center font-[family:var(--font-serif)] text-2xl tracking-[0.45em] text-neutral-600">
          HOME
        </div>
        <div className="mt-6 flex flex-col items-center gap-4 lg:flex-row lg:justify-center lg:gap-10">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="Barrilux"
              className="h-11 w-auto object-contain"
            />
            <div>
              <div className="font-[family:var(--font-serif)] text-lg tracking-wide text-neutral-600">
                Barrilux
              </div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                Infinite creation
              </div>
            </div>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.28em] text-neutral-500">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                className={
                  item.active
                    ? 'text-neutral-700'
                    : 'text-neutral-400 hover:text-neutral-600'
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
