import type { ReactNode } from 'react'

type CheckoutStepProps = {
  step: number
  title: string
  children: ReactNode
}

/** Numbered checkout block from the Figma «Оформлення замовлення» screen. */
export function CheckoutStep({ step, title, children }: CheckoutStepProps) {
  const titleId = `checkout-step-${step}`
  return (
    <section
      aria-labelledby={titleId}
      className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-5"
    >
      <h2 id={titleId} className="flex items-center gap-2.5 font-heading text-lg font-semibold">
        <span
          aria-hidden
          className="flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
        >
          {step}
        </span>
        {title}
      </h2>
      {children}
    </section>
  )
}
