
import { useState } from 'react'
import { Phone, MapPin, Send } from 'lucide-react'

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Formuläret är en prototyp.
    // Meddelanden kommer att kopplas till adminpanelen senare.
    alert('Tack för ditt meddelande! Formuläret är ännu inte aktiverat.')

    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  return (
    <div className="bg-[#F8F5EC]">

      {/* Hero */}
      <section
        className="relative flex min-h-[420px] items-center justify-center bg-cover bg-center text-center text-white md:min-h-[500px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.45)), url('/images/general/herobild kontakt.png')",
        }}
      >
        <div className="px-6">
          <div className="mb-6 flex items-center justify-center gap-5">
            <span className="h-px w-14 bg-[#F8F5EC]" />

            <p className="text-sm uppercase tracking-[0.25em]">
              Johan & Lisa Jansson Bygg AB
            </p>

            <span className="h-px w-14 bg-[#F8F5EC]" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl">
            Kontakt
          </h1>

          <p className="mt-5 text-lg md:text-xl">
            Hör gärna av dig till oss!
          </p>
        </div>

        {/* Vågformad övergång */}
        <div className="absolute bottom-0 left-0 w-full">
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

      {/* Kontaktinnehåll */}
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">

          <div className="mb-14 text-center">
            <h2 className="font-serif text-3xl text-[#304A32] md:text-4xl">
              Vi finns här för dig
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-[#5F665A]">
              Har du frågor om våra bostäder, stallplatser eller vår
              verksamhet? Tveka inte att höra av dig. Vi hjälper dig
              gärna!
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 md:gap-16">

            {/* Kontaktuppgifter */}
            <div className="flex flex-col">
              <h3 className="mb-8 font-serif text-2xl text-[#304A32]">
                Kontaktuppgifter
              </h3>

              <div className="space-y-8">

                {/* Johan */}
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8E8DC] text-[#304A32]">
                    <Phone size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#304A32]">
                      Johan
                    </h4>

                    <a
                      href="tel:+46753946589"
                      className="mt-1 text-[#5F665A] transition hover:text-[#304A32]"
                    >
                      +46 753 946 589
                    </a>
                  </div>
                </div>

                {/* Lisa */}
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8E8DC] text-[#304A32]">
                    <Phone size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#304A32]">
                      Lisa
                    </h4>

                    <a
                      href="tel:+46735698745"
                      className="mt-1 text-[#5F665A] transition hover:text-[#304A32]"
                    >
                      +46 735 698 745
                    </a>
                  </div>
                </div>

                {/* Adress */}
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8E8DC] text-[#304A32]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#304A32]">
                      Besöksadress
                    </h4>

                    <p className="mt-1 leading-relaxed text-[#5F665A]">
                      Västra Knavraåsvägen 3
                      <br />
                      Stenkullen
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-12 rounded-lg border border-[#DEDACF] bg-[#F1EEE4] p-6">
                <p className="font-serif text-xl text-[#304A32]">
                  Vi ser fram emot att höra från dig!
                </p>

                <p className="mt-2 text-sm leading-relaxed text-[#5F665A]">
                  Oavsett om du är intresserad av en bostad, en
                  stallplats eller bara har en fråga är du varmt
                  välkommen att kontakta oss.
                </p>
              </div>
            </div>

            {/* Kontaktformulär */}
            <div className="rounded-xl bg-white p-6 shadow-sm md:p-9">
              <h3 className="font-serif text-2xl text-[#304A32]">
                Skicka ett meddelande
              </h3>

              <p className="mt-3 mb-8 text-sm leading-relaxed text-[#77786F]">
                Fyll i formuläret nedan så återkommer vi till dig.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Namn */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-[#304A32]"
                  >
                    Namn *
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ditt namn"
                    className="w-full rounded-md border border-[#DEDACF] bg-[#FDFCF9] px-4 py-3 text-[#304A32] outline-none transition focus:border-[#71816A] focus:ring-2 focus:ring-[#71816A]/20"
                  />
                </div>

                {/* Telefon */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-[#304A32]"
                  >
                    Telefonnummer
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Ditt telefonnummer"
                    className="w-full rounded-md border border-[#DEDACF] bg-[#FDFCF9] px-4 py-3 text-[#304A32] outline-none transition focus:border-[#71816A] focus:ring-2 focus:ring-[#71816A]/20"
                  />
                </div>

                {/* E-post */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#304A32]"
                  >
                    E-post
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Din e-postadress"
                    className="w-full rounded-md border border-[#DEDACF] bg-[#FDFCF9] px-4 py-3 text-[#304A32] outline-none transition focus:border-[#71816A] focus:ring-2 focus:ring-[#71816A]/20"
                  />
                </div>

                {/* Ämne */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-[#304A32]"
                  >
                    Ämne
                  </label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Vad gäller ditt meddelande?"
                    className="w-full rounded-md border border-[#DEDACF] bg-[#FDFCF9] px-4 py-3 text-[#304A32] outline-none transition focus:border-[#71816A] focus:ring-2 focus:ring-[#71816A]/20"
                  />
                </div>

                {/* Meddelande */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-[#304A32]"
                  >
                    Meddelande *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Skriv ditt meddelande här..."
                    className="w-full resize-y rounded-md border border-[#DEDACF] bg-[#FDFCF9] px-4 py-3 text-[#304A32] outline-none transition focus:border-[#71816A] focus:ring-2 focus:ring-[#71816A]/20"
                  />
                </div>

                {/* Skicka */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#193D20] px-6 py-4 font-medium text-white transition duration-300 hover:bg-[#294F30]"
                >
                  <Send size={18} />
                  Skicka meddelande
                </button>

                <p className="text-xs leading-relaxed text-[#858579]">
                  Dina uppgifter används endast för att kunna besvara
                  ditt meddelande.
                </p>

              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
