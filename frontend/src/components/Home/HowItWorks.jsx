import { ShoppingBasket, Scissors, MessageCircle } from 'lucide-react'

const steps = [
  {
    id: 1,
    title: "Pick Today's Fresh Fish",
    description: 'Choose from Surmai, Pomfret, Prawns, Rohu & more at daily rates.',
    icon: ShoppingBasket
  },
  {
    id: 2,
    title: 'Select Cut & Cleaning Style',
    description: 'Curry Cut, Fry Slices, Whole Cleaned, or Boneless Fillet.',
    icon: Scissors
  },
  {
    id: 3,
    title: 'Send Order on WhatsApp',
    description: 'One tap opens WhatsApp with your ready-made order for pickup or delivery.',
    icon: MessageCircle
  }
]

function HowItWorks() {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-4">

      <div className="flex items-center justify-between border-b border-white/15 pb-3">

        <span className="text-sm font-semibold text-teal-200">
          How It Works
        </span>

        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200">
          3 Easy Steps
        </span>

      </div>

      <div className="space-y-4">

        {steps.map((step) => {

          const Icon = step.icon

          return (
            <div key={step.id} className="flex items-start gap-3.5">

              <div className="w-9 h-9 rounded-xl bg-teal-500/25 border border-teal-300/30 flex items-center justify-center text-teal-200 shrink-0">

                <Icon size={18} />

              </div>

              <div>

                <h3 className="font-semibold text-white text-sm">
                  {step.title}
                </h3>

                <p className="text-xs text-sky-100/80 mt-1">
                  {step.description}
                </p>

              </div>

            </div>
          )
        })}

      </div>

      <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-sky-100/90">

        <span>📍 Dudulgaon, Pune</span>

        <span>⏰ Same-day delivery / pickup</span>

      </div>

    </div>
  )
}

export default HowItWorks