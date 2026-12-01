import { socials } from '@/lib/data';

export default function Footer() {
  return <footer className="footer"><div className="wrap">
    <a className="wordmark" href="#top" aria-label="Ajay Kumar home">AK<span>.</span></a>
    <p className="mono">Ajay Kumar / Design &amp; motion</p>
    {socials.length > 0 && <nav aria-label="Social profiles">{socials.map(social => <a key={social.href} href={social.href}>{social.label}</a>)}</nav>}
    <a href="#top" className="back-top mono">Back to top <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 2c3.2 3.4 4.4 7.4 3.7 12H8.3C7.6 9.4 8.8 5.4 12 2ZM8.3 11 5 15v3l4-2m6.7-5 3.3 4v3l-4-2m-3 2v4"/><circle cx="12" cy="9" r="1.2"/></svg></a>
  </div></footer>;
}
