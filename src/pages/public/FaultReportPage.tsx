
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Send, Wrench, AlertCircle } from 'lucide-react'

interface FormData {
  name: string
  phone: string
  email: string
  address: string
  description: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
  address?: string
  description?: string
}

function FaultReportPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    address: '',
    description: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    if (name === 'phone') {
      const phoneDigits = value.replace(/\D/g, '')

      if (/[a-zA-ZåäöÅÄÖ]/.test(value)) {
        setErrors((previous) => ({
          ...previous,
          phone: 'Telefonnumret får endast innehålla siffror och telefontecken.',
        }))
      } else if (phoneDigits.length > 15) {
        setErrors((previous) => ({
          ...previous,
          phone: 'Telefonnumret får innehålla högst 15 siffror.',
        }))
      } else {
        setErrors((previous) => ({
          ...previous,
          phone: undefined,
        }))
      }
    } else {
      setErrors((previous) => ({
        ...previous,
        [name]: undefined,
      }))
    }
  }

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Du behöver fylla i ditt namn.'
    }

    const phoneDigits = formData.phone.replace(/\D/g, '')

    if (!formData.phone.trim()) {
      newErrors.phone = 'Du behöver fylla i ditt telefonnummer.'
    } else if (/[a-zA-ZåäöÅÄÖ]/.test(formData.phone)) {
      newErrors.phone =
        'Telefonnumret får endast innehålla siffror och telefontecken.'
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone =
        'Telefonnumret måste innehålla mellan 7 och 15 siffror.'
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = 'Ange en giltig e-postadress.'
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Du behöver fylla i bostadens adress.'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Du behöver beskriva vad som har hänt.'
    }

    return newErrors
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    alert('Tack för din felanmälan! Formuläret är ännu inte aktiverat.')

    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      description: '',
    })

    setErrors({})
  }

  const renderError = (error?: string) => {
    if (!error) return null

    return (
      <p className="mt-2 flex items-center gap-2 text-sm text-red-600">
        <AlertCircle size={15} />
        {error}
      </p>
    )
  }

  const getInputClass = (error?: string) =>
    `w-full rounded-md border bg-[#FDFCF9] px-4 py-3 outline-none transition focus:ring-2 ${
      error
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
        : 'border-[#DEDACF] focus:border-[#71816A] focus:ring-[#71816A]/20'
    }`

  return (
    <>
      {/* Hero */}
      <section
        className="relative flex min-h-[550px] items-center bg-cover bg-center px-6 py-24 text-white md:min-h-[680px] md:px-16"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(20, 40, 23, 0.78) 0%,
              rgba(20, 40, 23, 0.38) 50%,
              rgba(20, 40, 23, 0.05) 100%
            ),
            url('/images/general/hero bild felanmäla.png')
          `,
          backgroundPosition: 'center 55%',
          backgroundSize: 'cover',
        }}
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-2xl">

            {/* Företagsnamn med streck på båda sidor */}
            <div className="mb-6 flex items-center gap-5">
              <span className="h-px w-14 bg-[#F8F5EC]" />

              <p className="text-sm uppercase tracking-[0.25em]">
                Johan & Lisa Jansson Bygg AB
              </p>

              <span className="h-px w-14 bg-[#F8F5EC]" />
            </div>

            <h1 className="mb-6 font-serif text-5xl md:text-7xl">
              Felanmälan
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
              Har något gått sönder eller behöver något åtgärdas?
              Här kan du enkelt skicka in en felanmälan.
            </p>
          </div>
        </div>

        {/* Wave */}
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

      {/* Formulär */}
      <section className="bg-[#F8F5EC] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Wrench className="mx-auto mb-5 text-[#71816A]" size={34} />

            <h2 className="mb-5 font-serif text-3xl text-[#304A32] md:text-4xl">
              Behöver något åtgärdas?
            </h2>

            <p className="leading-relaxed text-[#555B50]">
              Har något gått sönder eller har ett problem uppstått i bostaden
              du hyr av oss? Fyll i formuläret nedan och beskriv vad som har
              hänt. Vi återkommer till dig för att komma överens om en tid då
              vi kan komma och titta på problemet.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto max-w-3xl rounded-lg bg-white p-6 shadow-sm md:p-10"
          >
            <div className="mb-8">
              <h3 className="mb-2 font-serif text-2xl text-[#304A32]">
                Din felanmälan
              </h3>

              <p className="text-sm text-[#77796F]">
                Fält markerade med * är obligatoriska.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {/* Namn */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#304A32]"
                >
                  Namn *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ditt namn"
                  className={getInputClass(errors.name)}
                />

                {renderError(errors.name)}
              </div>

              {/* Telefonnummer */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-[#304A32]"
                >
                  Telefonnummer *
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="070-123 45 67"
                  className={getInputClass(errors.phone)}
                />

                {renderError(errors.phone)}
              </div>

              {/* E-post */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#304A32]"
                >
                  E-postadress
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="namn@exempel.se"
                  className={getInputClass(errors.email)}
                />

                {renderError(errors.email)}
              </div>

              {/* Adress */}
              <div>
                <label
                  htmlFor="address"
                  className="mb-2 block text-sm font-medium text-[#304A32]"
                >
                  Bostadens adress *
                </label>

                <input
                  id="address"
                  name="address"
                  type="text"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Gatuadress och ort"
                  className={getInputClass(errors.address)}
                />

                {renderError(errors.address)}
              </div>
            </div>

            {/* Beskrivning */}
            <div className="mt-6">
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-[#304A32]"
              >
                Beskriv problemet *
              </label>

              <textarea
                id="description"
                name="description"
                rows={6}
                value={formData.description}
                onChange={handleChange}
                placeholder="Beskriv vad som har hänt och var problemet finns..."
                className={getInputClass(errors.description)}
              />

              {renderError(errors.description)}
            </div>

            {/* Integritet */}
            <p className="mt-5 text-sm leading-relaxed text-[#77796F]">
              Dina kontaktuppgifter används endast för att kunna återkomma
              angående din felanmälan.
            </p>

            {/* Skicka */}
            <button
              type="submit"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#304A32] px-7 py-3.5 text-white transition hover:bg-[#243B26]"
            >
              Skicka felanmälan
              <Send size={17} />
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default FaultReportPage
