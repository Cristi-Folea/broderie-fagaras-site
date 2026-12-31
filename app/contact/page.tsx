export default function Contact() {
  return (
    <main className="flex-1 bg-background px-4 py-12 md:px-8 md:py-20">
      <div className="mx-auto grid  gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-8">
          <section className="rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.2)] ring-0 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em]">
              Contact
            </p>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl text-primary">
              Atelier Broderie Făgăraș
            </h1>
            <div className="mt-6 space-y-3 text-lg ">
              <p>
                <span className="font-semibold ">Telefon: </span>
                <a href="https://wa.me/40762484411">0762 484 411</a>
              </p>
              <p>
                <span className="font-semibold">Email: </span>
                <a href="mailto:atelierbroderiefagaras@yahoo.com">
                  atelierbroderiefagaras@yahoo.com
                </a>
              </p>
            </div>
          </section>

          <section className="rounded-2xl  p-6 shadow-[0_0_25px_rgba(0,0,0,0.2)] ring-0 sm:p-8">
            <h2 className="text-2xl font-semibold ">Program</h2>
            <dl className="mt-5 divide-y divide-muted text-lg ">
              <div className="flex justify-between gap-4 py-3">
                <dt>Luni - Vineri</dt>
                <dd>10:00 - 17:00</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt>Sâmbătă</dt>
                <dd>Închis</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt>Duminică</dt>
                <dd>Închis</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-sm ">
          <iframe
            title="Locația Atelierului Broderie Făgăraș"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1743.0808339607736!2d24.976115244327065!3d45.84544929587738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x474ca17d1325bab7%3A0xcb36add47ce8498f!2sAtelier%20Broderie%20Fagaras!5e0!3m2!1sen!2sro!4v1798674106318!5m2!1sen!2sro"
            className="h-[420px] w-full rounded-xl border-0 sm:h-[520px]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
      </div>
    </main>
  );
}
