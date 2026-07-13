export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-white py-10 dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 text-sm text-slate-600 sm:px-6 lg:grid-cols-3 lg:px-8 dark:text-slate-300">
        <div>
          <p className="font-semibold text-slate-950 dark:text-white">AutoCheck Free</p>
          <p className="mt-2 max-w-sm">
            Безкоштовний сервіс перевірки авто зі США, історії аукціонів Copart/IAAI, пошкоджень, title status і орієнтовної економіки привозу.
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-950 dark:text-white">Можливості</p>
          <ul className="mt-2 space-y-2">
            <li>VIN та lot history</li>
            <li>Copart / IAAI фокус</li>
            <li>PDF, QR та історія перевірок</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-slate-950 dark:text-white">Важливо</p>
          <p className="mt-2">
            Якщо безкоштовні джерела не повертають поле, інтерфейс показує "Дані відсутні" замість помилки.
          </p>
        </div>
      </div>
    </footer>
  );
}
