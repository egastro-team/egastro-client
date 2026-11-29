import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import type { Cart } from '@/features/cart'
import { FormErrorAlert } from '@/components/form/form-error-alert'
import { FormTextField } from '@/components/form/form-text-field'
import { Button } from '@/components/ui/button'
import { applyServerErrors } from '@/lib/apply-server-errors'

import { usePlaceOrder } from '../api/orders-api'
import { checkoutFormSchema, type CheckoutFormValues } from '../schemas'
import { CheckoutStep } from './checkout-step'
import { CheckoutSummary } from './checkout-summary'

type CheckoutFormProps = {
  cart: Cart
}

/**
 * Figma «Оформлення замовлення»: numbered steps on the left, «Ваше замовлення» on the right.
 * The API accepts only phone, address and comment — no recipient name, delivery slot or payment
 * method — so only those steps are shown.
 */
export function CheckoutForm({ cart }: CheckoutFormProps) {
  const navigate = useNavigate()
  const placeOrder = usePlaceOrder()
  const [serverError, setServerError] = useState<string | null>(null)
  const hasUnavailable = cart.items.some((item) => !item.available)

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: { deliveryAddress: '', contactPhone: '', comment: '' },
  })

  const onSubmit = form.handleSubmit((values) => {
    setServerError(null)
    placeOrder.mutate(values, {
      onSuccess: (order) => navigate(`/orders/${order.id}/success`, { replace: true }),
      onError: (error) =>
        setServerError(
          applyServerErrors(error, form.setError, ['deliveryAddress', 'contactPhone', 'comment']),
        ),
    })
  })

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-6"
    >
      <div className="flex flex-col gap-4">
        <CheckoutStep step={1} title="Контактні дані">
          <FormTextField
            control={form.control}
            name="contactPhone"
            label="Телефон"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+38 (095) 123-45-42"
          />
        </CheckoutStep>
        <CheckoutStep step={2} title="Доставка">
          <FormTextField
            control={form.control}
            name="deliveryAddress"
            label="Адреса доставки"
            autoComplete="street-address"
            placeholder="м. Чернівці, вул. Головна, 120, кв. 45"
          />
        </CheckoutStep>
        <CheckoutStep step={3} title="Коментар">
          <FormTextField
            control={form.control}
            name="comment"
            label="Коментар до замовлення (необовʼязково)"
            placeholder="Наприклад: код домофону 45К"
            multiline
          />
        </CheckoutStep>
      </div>
      <div className="lg:sticky lg:top-20">
        <CheckoutSummary cart={cart}>
          <FormErrorAlert message={serverError} />
          <Button
            type="submit"
            size="lg"
            className="h-11 text-base"
            disabled={hasUnavailable || placeOrder.isPending}
          >
            {placeOrder.isPending ? 'Оформлюємо…' : 'Підтвердити замовлення'}
          </Button>
        </CheckoutSummary>
      </div>
    </form>
  )
}
