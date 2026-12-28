import { useDocumentTitle } from '../lib/useDocumentTitle';
import { PageTransition } from '../components/motion/PageTransition';
import { ActionButton } from '../components/ui/ActionButton';

export function NotFoundPage() {
  useDocumentTitle('Halaman tidak ditemukan');

  return (
    <PageTransition>
      <section className="flex min-h-[65vh] items-center justify-center px-5 py-20">
        <div className="max-w-lg text-center">
          <p className="font-title text-[clamp(4.5rem,16vw,8.5rem)] font-extrabold italic leading-none tracking-[-0.05em] text-[#FF690D]/90">
            404
          </p>
          <h1 className="capitalize mt-4 font-title text-2xl sm:text-3xl font-extrabold text-[#F5F5F3]">
            Halaman tidak ditemukan.
          </h1>
          <p className="mt-3 font-body text-sm sm:text-base text-[#A5A5A5]">
            Alamat yang kamu tuju tidak tersedia atau telah dipindahkan.
          </p>
          <div className="mt-8 flex justify-center">
            <ActionButton to="/" label="Kembali ke Beranda" variant="primary" />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
