import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'

import { useLanguage } from '../context/LanguageContext'
import { useToast } from '../hooks/use-toast'

const schema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string().min(10),
})

type FormData = z.infer<typeof schema>

export const FormComponent = () => {
  const { toast } = useToast()
  const { t } = useLanguage()
  const form = t.InTouch.form
  const { register, handleSubmit, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).catch(() => null)

    if (!res?.ok) {
      toast({ title: 'Error', variant: 'destructive', duration: 2500 })
      return
    }

    toast({
      title: form.toastTitle,
      description: form.toastDescription,
      duration: 2500,
    })
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='w-full max-w-2xl rounded-md border border-line bg-surface p-6 shadow-[inset_3px_0_0_rgb(var(--fire))] md:p-10'
    >
      <div className='mb-8'>
        <div className='mb-6 flex size-12 items-center justify-center rounded-md bg-fire'>
          <svg
            aria-hidden
            className='size-6 text-black'
            fill='currentColor'
            viewBox='0 0 20 20'
          >
            <path d='M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 1.293a1 1 0 011.414 0l3.293 3.293 3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' />
          </svg>
        </div>
        <h2 className='display mb-3 text-4xl md:text-5xl'>{form.formTitle}</h2>
        <p className='body'>{form.formSubtitle}</p>
      </div>

      <div className='space-y-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div>
            <label htmlFor='Name' className='kicker mb-2 block'>
              {form.nameLabel}
            </label>
            <input
              {...register('name')}
              autoComplete='on'
              minLength={2}
              type='text'
              id='Name'
              placeholder={form.namePlaceholderFull}
              className='w-full rounded-md border border-line bg-page px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-fire focus:outline-none'
            />
          </div>
          <div>
            <label htmlFor='Email' className='kicker mb-2 block'>
              {form.emailLabel}
            </label>
            <input
              {...register('email')}
              autoComplete='on'
              type='email'
              id='Email'
              placeholder={form.emailPlaceholderFull}
              className='w-full rounded-md border border-line bg-page px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-fire focus:outline-none'
            />
          </div>
        </div>

        <div>
          <label htmlFor='Message' className='kicker mb-2 block'>
            {form.messageLabel}
          </label>
          <textarea
            {...register('message')}
            id='Message'
            autoComplete='on'
            minLength={10}
            rows={5}
            placeholder={form.messagePlaceholderFull}
            className='w-full rounded-md border border-line bg-page px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-fire focus:outline-none resize-none'
          ></textarea>
        </div>

        <button
          type='submit'
          className='w-full rounded-md bg-fire px-6 py-3 font-semibold text-black transition-colors duration-200 hover:bg-yellow-400 md:py-4'
        >
          {form.submitButtonFull}
        </button>
      </div>
    </form>
  )
}
