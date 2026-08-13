import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-extrabold uppercase tracking-normal transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-[var(--color-gold)] text-[var(--color-near-black)] shadow-[0_16px_40px_rgba(246,179,52,0.25)] hover:-translate-y-0.5 hover:bg-[#ffd166] focus-visible:outline-[var(--color-gold)]',
        red:
          'bg-[var(--color-red)] text-white shadow-[0_16px_40px_rgba(143,21,27,0.28)] hover:-translate-y-0.5 hover:bg-[#a91b22] focus-visible:outline-[var(--color-orange)]',
        outline:
          'border border-white/25 bg-white/8 text-white backdrop-blur hover:-translate-y-0.5 hover:bg-white/14 focus-visible:outline-white',
        ghost:
          'text-[var(--color-near-black)] hover:bg-black/5 focus-visible:outline-[var(--color-red)]',
      },
      size: {
        sm: 'h-10 px-4',
        md: 'h-12 px-5',
        lg: 'h-14 px-7',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
}
