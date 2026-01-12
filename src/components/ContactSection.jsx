export default function ContactSection() {
  return (
    <section className="mt-16">
      <div className="relative overflow-hidden bg-[linear-gradient(115deg,_#4c463c,_#2a2722_55%,_#1a1a1a)] text-neutral-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_10%,_rgba(255,255,255,0.18),_transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded border border-white/10 bg-white/5 p-8 backdrop-blur">
              <p className="text-[11px] uppercase tracking-[0.35em] text-neutral-300">
                Get in touch
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-neutral-300">
                Have a project in mind or need more details? Fill your
                information below and our team will get back to discuss your
                requirements.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  'Full name',
                  'Email',
                  'Number',
                  'Company',
                  'Title',
                  'Country of interest'
                ].map((label) => (
                  <label
                    key={label}
                    className="text-[11px] uppercase tracking-[0.25em] text-neutral-300"
                  >
                    {label}
                    <input
                      type="text"
                      placeholder={label === 'Email' ? 'you@example.com' : 'John Doe'}
                      className="mt-2 w-full border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder:text-neutral-400 focus:border-white focus:outline-none"
                    />
                  </label>
                ))}
              </div>
              <label className="mt-6 block text-[11px] uppercase tracking-[0.25em] text-neutral-300">
                Message
                <textarea
                  rows="3"
                  placeholder="Tell us a bit about your project or inquiry..."
                  className="mt-2 w-full border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder:text-neutral-400 focus:border-white focus:outline-none"
                />
              </label>
              <div className="mt-6 flex justify-center">
                <button className="rounded bg-white px-6 py-2 text-xs uppercase tracking-[0.3em] text-neutral-700">
                  Submit
                </button>
              </div>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded border border-white/10 bg-[linear-gradient(135deg,_rgba(255,255,255,0.05),_transparent_70%)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(255,255,255,0.12),_transparent_65%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(0,0,0,0.25),_transparent_60%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
