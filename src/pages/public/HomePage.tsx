import { Link } from 'react-router'

function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#26384A]">

      {/* HERO */}
      <section
        className="relative flex min-h-[680px] items-center px-6 py-24 md:min-h-[700px] md:px-16"
        style={{
          backgroundColor: '#304A32',
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(20, 40, 23, 0.88) 0%,
              rgba(20, 40, 23, 0.58) 38%,
              rgba(20, 40, 23, 0.08) 75%
            ),
            url('/images/general/gården.jpg')
          `,
          backgroundPosition: 'center center',
          backgroundSize: '100% auto',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-2xl text-white">

            <h1 className="mb-7 font-serif text-5xl font-semibold leading-[1.08] md:text-7xl">
              Välkommen!
            </h1>

            <p className="mb-10 max-w-lg font-serif text-lg leading-relaxed md:text-xl">
              En verksamhet med fastigheter,
              lantlig miljö och hästverksamhet.
            </p>

            <div className="flex flex-wrap gap-5">

              <Link
                to="/fastigheter"
                className="rounded-xl border border-[#F8F5EC] px-7 py-4 font-serif text-lg text-white transition duration-300 hover:bg-[#F8F5EC] hover:text-[#26384A]"
              >
                ♧ &nbsp; Utforska våra fastigheter
              </Link>

              <Link
                to="/stallplatser"
                className="relative z-10 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#F8F5EC] px-7 py-4 font-serif text-lg text-[#304A32] transition duration-300 hover:bg-white"
              >
                Läs om stallverksamheten
              </Link>

            </div>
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
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-16">
        <div className="mx-auto max-w-3xl text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#71816A]">
            Välkommen till vår verksamhet
          </p>

          <p className="font-serif text-lg leading-relaxed text-[#5D6256]">
            Vi erbjuder boende och stallplatser i en lantlig
            miljö där det finns utrymme att trivas och utvecklas.
            Här kan du läsa mer om våra fastigheter och
            verksamheten på gården.
          </p>
        </div>
      </section>

      {/* VÅRA OMRÅDEN */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3 md:px-16">

        {/* Fastigheter */}
        <Link
          to="/fastigheter"
          className="group rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="mb-3 font-serif text-2xl font-semibold text-[#304A32]">
            Fastigheter
          </h3>

          <p className="mb-6 leading-relaxed text-[#687064]">
            Upptäck våra bostäder och lediga hyresmöjligheter.
          </p>

          <span className="font-medium text-[#304A32]">
            Läs mer →
          </span>
        </Link>

        {/* Stallplatser */}
        <Link
          to="/stallplatser"
          className="group rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="mb-3 font-serif text-2xl font-semibold text-[#304A32]">
            Stallplatser
          </h3>

          <p className="mb-6 leading-relaxed text-[#687064]">
            Läs mer om våra stall och möjligheter till stallplats.
          </p>

          <span className="font-medium text-[#304A32]">
            Läs mer →
          </span>
        </Link>

        {/* Felanmälan */}
        <Link
          to="/felanmalan"
          className="group rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h3 className="mb-3 font-serif text-2xl font-semibold text-[#304A32]">
            Felanmälan
          </h3>

          <p className="mb-6 leading-relaxed text-[#687064]">
            Har något gått sönder eller uppstått ett problem i
            bostaden du hyr av oss? Gör en felanmälan så
            återkommer vi till dig för att komma överens om en
            tid då vi kan komma och titta på problemet.
          </p>

          <span className="font-medium text-[#304A32]">
            Gör en felanmälan →
          </span>
        </Link>

      </section>

    </div>
  )
}

export default HomePage
