
function StablePage() {
  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#26384A]">

      {/* HERO */}
      <section
        className="relative flex min-h-[480px] items-center bg-cover bg-center px-6 py-24 md:min-h-[520px] md:px-16"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(20, 40, 23, 0.75) 0%,
              rgba(20, 40, 23, 0.35) 65%,
              rgba(20, 40, 23, 0.15) 100%
            ),
            url('/images/general/gården.jpg')
          `,
          backgroundPosition: 'center 45%',
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl text-white">
            <div className="mb-6 flex items-center gap-5">
              <span className="h-px w-14 bg-[#F8F5EC]" />
              <p className="text-sm uppercase tracking-[0.25em]">
                Johan & Lisa Jansson Bygg AB
              </p>
              <span className="h-px w-14 bg-[#F8F5EC]" />
            </div>

            <h1 className="font-serif text-5xl font-semibold md:text-7xl">
              Stallplatser
            </h1>

            <p className="mt-5 font-serif text-2xl italic md:text-3xl">
              En plats för både häst och människa.
            </p>
          </div>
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
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="mb-5 font-serif text-3xl font-semibold text-[#304A32] md:text-4xl">
          Välkommen till Stillestorps gård
        </h2>

        <p className="font-serif text-lg leading-relaxed text-[#5D6256]">
          På Stillestorps gård finns en lantlig hästmiljö
          med stall, ridhus, paddock, spolspilta och numera
          även lösdrift. Här finns utrymmen och möjligheter
          för både hästar och människor.
        </p>
      </section>

      {/* INFORMATION OM ANLÄGGNINGEN */}
      <section className="mx-6 mb-16 rounded-2xl bg-[#EAE8DC] px-6 py-10 md:mx-auto md:max-w-5xl md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 font-serif text-2xl font-semibold text-[#304A32] md:text-3xl">
            En anläggning med plats för många hästar
          </h2>

          <p className="mb-8 leading-relaxed text-[#5D6256]">
            På gården finns totalt 25 boxplatser, varav
            7 är uteboxar och resterande är inneboxar.
            Anläggningen erbjuder även ridhus, paddock,
            spolspilta och lösdrift.
          </p>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
            <div>
              <p className="font-serif text-4xl font-semibold text-[#304A32]">
                25
              </p>
              <p className="mt-1 text-sm text-[#5D6256]">
                Boxplatser
              </p>
            </div>

            <div>
              <p className="font-serif text-4xl font-semibold text-[#304A32]">
                7
              </p>
              <p className="mt-1 text-sm text-[#5D6256]">
                Uteboxar
              </p>
            </div>

            <div>
              <p className="font-serif text-xl font-semibold text-[#304A32]">
                Ridhus
              </p>
            </div>

            <div>
              <p className="font-serif text-xl font-semibold text-[#304A32]">
                Paddock
              </p>
            </div>

            <div>
              <p className="font-serif text-xl font-semibold text-[#304A32]">
                Lösdrift
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BILDGALLERI */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-semibold text-[#304A32] md:text-4xl">
            Upptäck anläggningen
          </h2>

          <p className="mt-3 text-[#5D6256]">
            En närmare titt på våra stall och faciliteter.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">

          {/* Lilla stallet */}
          <div className="relative overflow-hidden rounded-xl md:col-span-3">
            <img
              src="/images/general/lilla stallet.jpg"
              alt="Lilla stallet på Stillestorps gård"
              className="h-[260px] w-full object-cover md:h-[340px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-6 font-serif text-2xl font-semibold text-white">
              Lilla stallet
            </h3>
          </div>

          {/* Stora stallet */}
          <div className="relative overflow-hidden rounded-xl md:col-span-3">
            <img
              src="/images/general/stora stallet.jpg"
              alt="Stora stallet"
              className="h-[260px] w-full object-cover md:h-[340px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-6 font-serif text-2xl font-semibold text-white">
              Stora stallet
            </h3>
          </div>

          {/* Ridhuset */}
          <div className="relative overflow-hidden rounded-xl md:col-span-3">
            <img
              src="/images/general/ridhuset.jpg"
              alt="Ridhuset på Stillestorps gård"
              className="h-[240px] w-full object-cover md:h-[300px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-6 font-serif text-2xl font-semibold text-white">
              Ridhuset
            </h3>
          </div>

          {/* Spolspilta */}
          <div className="relative overflow-hidden rounded-xl md:col-span-3">
            <img
              src="/images/general/spolspilta.jpg"
              alt="Spolspilta"
              className="h-[240px] w-full object-cover md:h-[300px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-6 font-serif text-2xl font-semibold text-white">
              Spolspilta
            </h3>
          </div>

          {/* Sadelkammaren */}
          <div className="relative overflow-hidden rounded-xl md:col-span-2">
            <img
              src="/images/general/sadelkammaren.jpg"
              alt="Sadelkammaren"
              className="h-[220px] w-full object-cover md:h-[250px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-5 font-serif text-xl font-semibold text-white">
              Sadelkammaren
            </h3>
          </div>

          {/* Hinder och utrustning */}
          <div className="relative overflow-hidden rounded-xl md:col-span-2">
            <img
              src="/images/general/hinder.jpg"
              alt="Hinder och utrustning"
              className="h-[220px] w-full object-cover md:h-[250px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-5 font-serif text-xl font-semibold text-white">
              Hinder och utrustning
            </h3>
          </div>

          {/* Hagar */}
          <div className="relative overflow-hidden rounded-xl md:col-span-2">
            <img
              src="/images/general/hagarna.jpg"
              alt="Hagarna på gården"
              className="h-[220px] w-full object-cover md:h-[250px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h3 className="absolute bottom-5 left-5 font-serif text-xl font-semibold text-white">
              Hagarna
            </h3>
          </div>

        </div>
      </section>

      {/* INTRESSEANMÄLAN */}
      <section className="mx-6 mb-20 overflow-hidden rounded-2xl bg-[#304A32] md:mx-auto md:max-w-7xl">
        <div className="grid items-center md:grid-cols-2">
          <img
            src="/images/general/gårdsplan.jpg"
            alt="Stillestorps gård"
            className="h-[260px] w-full object-cover md:h-full"
          />

          <div className="px-8 py-12 text-white md:px-12 md:py-16">
            <h2 className="mb-5 font-serif text-3xl font-semibold md:text-4xl">
              Letar du efter en stallplats?
            </h2>

            <p className="mb-8 leading-relaxed">
              Är du intresserad av att ha din häst hos oss?
              Skicka en intresseanmälan så berättar vi mer.
            </p>

            <a
              href="/intresseanmalan"
              className="inline-block rounded-lg bg-[#F8F5EC] px-7 py-4 font-serif text-lg text-[#304A32] transition hover:bg-white"
            >
              Anmäl ditt intresse →
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}

export default StablePage
