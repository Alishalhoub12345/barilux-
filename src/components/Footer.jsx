import logo from '../assets/barrilux-logo-white.png';

export default function Footer() {
  return (
    <div className="bg-[#0b0b0c] text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[auto_1fr] lg:items-start">
        <div className="flex items-start gap-4">
          <img
            src={logo}
            alt="Barrilux"
            className="h-12 w-auto object-contain"
          />
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-[0.35em] text-neutral-200">
              Barrilux
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
              Infinite creation
            </div>
          </div>
        </div>
        <div className="text-xs uppercase tracking-[0.3em] text-neutral-400">
          <div className="text-sm text-neutral-200">Barrilux - Lebanon</div>
          <div className="mt-2 space-y-1 text-[10px] text-neutral-500">
            <div>Fanar, Beirut, Lebanon</div>
            <div>+961 1 872 423</div>
            <div>sales@barrilux.com</div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-2 text-[9px] text-neutral-500">
            {[
              'Bahrain',
              'Egypt',
              'India',
              'Iraq',
              'Jordan',
              'KSA',
              'Kuwait',
              'Lebanon',
              'Nigeria',
              'Qatar',
              'UAE'
            ].map((item, index, list) => (
              <span key={item}>
                {item}
                {index !== list.length - 1 ? ' - ' : ''}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-4 text-[10px] uppercase tracking-[0.3em] text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Barrilux. All rights reserved.</span>
          <span>Site manager: A.O. info@barrilux.com</span>
        </div>
      </div>
    </div>
  );
}
