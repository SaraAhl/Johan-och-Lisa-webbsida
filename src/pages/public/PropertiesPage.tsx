
function PropertiesPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#26384A]">

      {/* HERO */}
      <section
        className="relative flex min-h-[480px] items-center justify-center bg-cover bg-center px-6 py-24 md:min-h-[520px]"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(20, 40, 23, 0.35),
              rgba(20, 40, 23, 0.35)
            ),
            url('/images/general/hero fastigheter.png')
          `,
          backgroundPosition: 'center',
        }}
      >
        <div className="text-center text-white">

          {/* Företagsnamn med dekorativa streck */}
          <div className="mb-6 flex items-center justify-center gap-5">
            <span className="h-px w-14 bg-[#F8F5EC]" />

            <p className="text-sm uppercase tracking-[0.25em]">
              Johan & Lisa Jansson Bygg AB
            </p>

            <span className="h-px w-14 bg-[#F8F5EC]" />
          </div>

          <h1 className="font-serif text-5xl font-semibold md:text-7xl">
            Våra fastigheter
          </h1>

          <p className="mt-5 font-serif text-xl italic md:text-2xl">
            Hitta ditt nästa hem hos oss.
          </p>
        </div>

        {/* Vågig nederkant */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="block h-[75px] w-full md:h-[110px]"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,35 C220,35 330,55 480,78 C620,100 700,115 820,95 C1000,65 1110,35 1240,35 C1330,35 1390,42 1440,48 L1440,120 L0,120 Z"
              fill="#F8F5EC"
            />
          </svg>
        </div>
      </section>

      {/* INTRODUKTION */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-serif text-lg leading-relaxed text-[#5D6256]">
          Vi erbjuder bostäder i olika storlekar och miljöer.
          Här kan du få en inblick i våra fastigheter och
          de boenden vi hyr ut.
        </p>
      </section>

      {/* FASTIGHETER */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-12">

        {/* Gamla affären */}
        <div className="grid items-center gap-8 border-b border-[#D8CBB2] py-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <img
            src="/images/general/gamla affären.png"
            alt="Grå bostadsfastighet"
            className="h-[200px] w-full rounded-xl object-cover md:h-[240px]"
          />

          <div>
            <h2 className="mb-4 font-serif text-3xl font-semibold text-[#304A32]">
              Våra bostäder
            </h2>
            <p className="leading-relaxed text-[#5D6256]">
              Här hittar du en av våra bostadsfastigheter.
              Mer information om bostäderna kommer.
            </p>
          </div>
        </div>

        {/* Grönstensvägen */}
        <div className="grid items-center gap-8 border-b border-[#D8CBB2] py-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <img
            src="/images/general/grönstensvägen.jpg"
            alt="Grönstensvägen"
            className="h-[200px] w-full rounded-xl object-cover md:h-[240px]"
          />

          <div>
            <h2 className="mb-4 font-serif text-3xl font-semibold text-[#304A32]">
              Grönstensvägen
            </h2>
            <p className="leading-relaxed text-[#5D6256]">
              Ett modernt tvåvåningshus med lägenheter i
              varierande storlekar, från 1 rok till 4 rok.
              Fastigheten färdigställdes 2020.
            </p>
          </div>
        </div>

        {/* Grönstensvägen - kompletterande bild */}
        <div className="grid items-center gap-8 border-b border-[#D8CBB2] py-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <img
            src="/images/general/grönstensvägen 4.png"
            alt="Grönstensvägen, ytterligare vy"
            className="h-[200px] w-full rounded-xl object-cover md:h-[240px]"
          />

          <div>
            <h2 className="mb-4 font-serif text-3xl font-semibold text-[#304A32]">
              Grönstensvägen
            </h2>
            <p className="leading-relaxed text-[#5D6256]">
              Ytterligare en vy av fastigheten.
            </p>
          </div>
        </div>

        {/* Knavråsvägen */}
        <div className="grid items-center gap-8 border-b border-[#D8CBB2] py-10 md:grid-cols-[1.4fr_1fr] md:gap-12">
          <img
            src="/images/general/knavraås vägen.png"
            alt="Bostadshus vid Knavråsvägen"
            className="h-[200px] w-full rounded-xl object-cover md:h-[240px]"
          />

          <div>
            <h2 className="mb-4 font-serif text-3xl font-semibold text-[#304A32]">
              Fler bostäder
            </h2>
            <p className="leading-relaxed text-[#5D6256]">
              Här finns ytterligare bostäder i en lugn och
              lantlig miljö.
            </p>
          </div>
        </div>

        {/* STILLESTORPS GÅRD */}
        <div className="pt-20">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-5 flex items-center justify-center gap-5">
              <span className="h-px w-14 bg-[#71816A]" />
              <p className="text-sm uppercase tracking-[0.25em] text-[#71816A]">
                Stillestorps gård
              </p>
              <span className="h-px w-14 bg-[#71816A]" />
            </div>

            <h2 className="mb-5 font-serif text-3xl font-semibold text-[#304A32] md:text-4xl">
              Bostäder på gården
            </h2>

            <p className="font-serif text-lg leading-relaxed text-[#5D6256]">
              På Stillestorps gård finns tre fastigheter som
              hyrs ut – två större hus och ett mindre hus.
              Här erbjuds boende i en lantlig miljö med
              närhet till gårdens omgivningar.
            </p>
          </div>

          {/* Bilder på fastigheterna */}
          <div className="grid gap-6 md:grid-cols-2">
            <img
              src="/images/general/gårdsplanen rött.jpg"
              alt="Det mindre röda huset på Stillestorps gård"
              className="h-[220px] w-full rounded-xl object-cover md:h-[280px]"
            />

            <img
              src="/images/general/2 hus gården.jpg"
              alt="Två av bostadshusen på Stillestorps gård"
              className="h-[220px] w-full rounded-xl object-cover md:h-[280px]"
            />
          </div>
        </div>

      </section>

      {/* INTRESSEANMÄLAN */}
      <section className="mx-6 mb-20 rounded-2xl bg-[#304A32] px-8 py-14 text-white md:mx-auto md:max-w-7xl md:px-12">
        <h2 className="mb-4 font-serif text-3xl font-semibold md:text-4xl">
          Är du intresserad av att hyra av oss?
        </h2>

        <p className="mb-8 max-w-2xl leading-relaxed">
          Skicka en intresseanmälan så kontaktar vi dig
          med mer information.
        </p>

        <a
          href="/intresseanmalan"
          className="inline-block rounded-lg bg-[#F8F5EC] px-7 py-4 font-serif text-lg text-[#304A32] transition hover:bg-white"
        >
          Gör en intresseanmälan →
        </a>
      </section>

    </div>
  )
}

export default PropertiesPage
