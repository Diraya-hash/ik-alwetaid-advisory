// Root: send visitors to their preferred language (static export friendly).
const redirect = `(function(){var ar=(navigator.language||'').toLowerCase().indexOf('ar')===0;location.replace(ar?'/ar/':'/en/');})();`;

export default function Root() {
  return (
    <main className="grid min-h-screen place-items-center p-8 text-center">
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <p>
        <a className="underline" href="/en/">English</a> · <a className="underline" href="/ar/">العربية</a>
      </p>
    </main>
  );
}
