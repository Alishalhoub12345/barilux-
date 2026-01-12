import { useState } from 'react';

const specItems = [
  { label: 'Interior Gas Emission' },
  { label: 'Fungal Resistance', highlight: true },
  { label: 'Acoustics' },
  { label: 'Anti-Aging' },
  { label: 'Moisture Resistance' },
  { label: 'UV Resistance' },
  { label: 'Fire Certification' },
  { label: 'Environment' },
  { label: 'Light Diffusion' },
  { label: 'Bacterial Resistance' },
  { label: 'Impact Resistance' },
  { label: 'Sound Insulation' }
];

const characteristics = [
  {
    title: 'Big Stretches',
    detail:
      'Barrilux ceilings were originally designed for very large areas. Due to the right width and easy dismantling features, you can achieve very big spans of flat and homogenous look without any joints.'
  },
  { title: 'Decorative joints' },
  { title: 'Reduced obstruction' },
  { title: 'Indirect lighting' },
  { title: 'Suspended ceiling' },
  { title: 'Quick installation & dismantling' },
  { title: 'Clean installation' },
  { title: 'Maintenance' },
  { title: 'Cleaning' },
  { title: 'Hygienic' },
  { title: 'Inert' },
  { title: 'Moisture proof' },
  { title: 'Water proof' },
  { title: 'Ecological' },
  { title: 'Dust proof' },
  { title: 'Durability' },
  { title: 'Ageing' },
  { title: 'Stable' }
];

export default function SpecsSection() {
  const [specTab, setSpecTab] = useState('specs');

  return (
    <section className="mt-14 bg-white px-6 pb-10 pt-8 text-center shadow-card">
      <p className="text-[11px] uppercase tracking-[0.35em] text-neutral-400">
        Technical Specifications &amp; Performance
      </p>
      <h2 className="mt-3 font-[family:var(--font-serif)] text-2xl text-neutral-700">
        Detailed product specifications and proven performance
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-500">
        Covering installation, durability, acoustics, safety, hygiene, and
        sustainability.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setSpecTab('specs')}
          className={
            specTab === 'specs'
              ? 'rounded bg-neutral-900 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white'
              : 'rounded border border-neutral-200 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-neutral-500'
          }
        >
          Technical Specifications
        </button>
        <button
          type="button"
          onClick={() => setSpecTab('characteristics')}
          className={
            specTab === 'characteristics'
              ? 'rounded bg-neutral-900 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white'
              : 'rounded border border-neutral-200 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-neutral-500'
          }
        >
          General Characteristics
        </button>
      </div>

      {specTab === 'specs' ? (
        <div className="mt-8 grid gap-0 border border-neutral-200 sm:grid-cols-2 lg:grid-cols-6">
          {specItems.map((item) => (
            <div
              key={item.label}
              className="group relative border-b border-neutral-200 border-r border-neutral-200 bg-white px-4 py-6 text-[11px] uppercase tracking-[0.25em] text-neutral-500"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-400">
                <span className="text-[10px]">+</span>
              </div>
              {item.label}
              {item.highlight && (
                <div className="absolute left-6 top-16 z-10 hidden w-56 rounded border border-neutral-200 bg-white p-4 text-left text-[10px] normal-case tracking-normal text-neutral-500 shadow-xl group-hover:block">
                  <div className="text-[11px] uppercase tracking-[0.25em] text-neutral-600">
                    Fungal resistance
                  </div>
                  <p className="mt-2">
                    Barrilux is resistant to fungal deposits. No growth
                    according to ASTM G21-96.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-3 text-left text-xs uppercase tracking-[0.25em] text-neutral-500 sm:grid-cols-2 lg:grid-cols-3">
          {characteristics.map((item, index) => (
            <div
              key={item.title}
              className="rounded border border-neutral-200 bg-white px-4 py-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-neutral-600">
                  {item.title}
                </span>
                <span className="text-neutral-400">+</span>
              </div>
              {index === 0 && (
                <p className="mt-3 text-[10px] normal-case tracking-normal text-neutral-500">
                  {item.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
