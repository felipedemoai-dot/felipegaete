const BRANDS = [
  { name: 'Banco de Chile', file: 'bancodechile' },
  { name: 'BancoEstado', file: 'bancoestado' },
  { name: 'Scotiabank', file: 'scotiabank' },
  { name: 'Always', file: 'always' },
  { name: 'Dove', file: 'dove' },
  { name: 'Nestlé', file: 'nestle' },
  { name: "Hellmann's", file: 'hellmanns' },
  { name: 'Falabella', file: 'falabella' },
  { name: 'Seguros Falabella', file: 'segurosfalabella' },
  { name: 'Tottus', file: 'tottus' },
  { name: 'Emiliana', file: 'emiliana' },
  { name: 'Costa', file: 'costa' },
  { name: 'Amnesty International', file: 'amnesty' },
  { name: 'Líder', file: 'lider' },
  { name: 'Jumbo', file: 'jumbo' },
  { name: 'Lucchetti', file: 'lucchetti' },
  { name: 'Arcor', file: 'arcor' },
  { name: 'Colun', file: 'colun' },
  { name: 'Carozzi', file: 'carozzi' },
  { name: 'Upa!', file: 'upa' },
  { name: 'Entel', file: 'entel' },
  { name: 'Mitsubishi Motors', file: 'mitsubishi' },
  { name: 'La Barra de CCU', file: 'ccu' },
  { name: 'World Vision', file: 'worldvision' },
  { name: 'Gobierno de Chile', file: 'gobierno' },
]

export function BrandMarquee() {
  const row = [...BRANDS, ...BRANDS]
  return (
    <section
      aria-label="Marcas con las que he trabajado"
      className="border-y border-border bg-muted py-5 md:py-6"
    >
      <div className="group flex overflow-hidden">
        <div className="flex shrink-0 animate-[marquee_50s_linear_infinite] items-center gap-12 pr-12 group-hover:[animation-play-state:paused] md:gap-16 md:pr-16">
          {row.map((b, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${b.file}-${i}`}
              src={`/logos/${b.file}.png`}
              alt={b.name}
              height={32}
              className="h-8 w-auto opacity-50 grayscale transition-opacity duration-300 group-hover:opacity-70"
              style={{ maxWidth: '120px', objectFit: 'contain' }}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 animate-[marquee_50s_linear_infinite] items-center gap-12 pr-12 group-hover:[animation-play-state:paused] md:gap-16 md:pr-16"
        >
          {row.map((b, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`dup-${b.file}-${i}`}
              src={`/logos/${b.file}.png`}
              alt=""
              height={32}
              className="h-8 w-auto opacity-50 grayscale transition-opacity duration-300 group-hover:opacity-70"
              style={{ maxWidth: '120px', objectFit: 'contain' }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
