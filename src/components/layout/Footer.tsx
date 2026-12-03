import Link from 'next/link';

export default function Footer() {
  const year = 2026; // Static year — update annually
  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: '#E7E7E3', backgroundColor: '#F8F8F6' }}
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-semibold text-[#171717] tracking-tight">
              ODDLY
            </Link>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: '#777777' }}>
              A little strange.<br />A little unexpected.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-widest uppercase" style={{ color: '#777777' }}>
              Navigate
            </p>
            {[
              { href: '/', label: 'Home' },
              { href: '/explore', label: 'Explore' },
              { href: '/experiments', label: 'Experiments' },
              { href: '/about', label: 'About' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#171717] hover:opacity-60 transition-opacity w-fit"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Experiments */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-widest uppercase" style={{ color: '#777777' }}>
              Experiments
            </p>
            {[
              { href: '/experiments/random-discovery', label: 'Random Discovery' },
              { href: '/experiments/dont-click', label: "Don't Click This" },
              { href: '/experiments/internet-aura', label: 'Your Internet Aura' },
              { href: '/experiments/message-for-you', label: 'A Message For You' },
              { href: '/experiments/who-are-you', label: 'Who Are You, Really?' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#171717] hover:opacity-60 transition-opacity w-fit"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          style={{ borderTop: '1px solid #E7E7E3' }}
        >
          <p className="text-xs" style={{ color: '#777777' }}>
            © {year} ODDLY. Stay curious. Stay weird.
          </p>
          <p className="text-xs" style={{ color: '#777777' }}>
            No databases. No tracking. Just experiments.
          </p>
        </div>
      </div>
    </footer>
  );
}
