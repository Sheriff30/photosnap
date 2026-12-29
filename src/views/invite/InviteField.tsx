import { type ComponentProps, type FC, useId } from 'react';

import { useFormContext } from 'react-hook-form';

import { Conditional } from '@components/utils';

import { cn } from '@utils';

import type { InviteForm } from './schema';

export const FIELD =
  'type-body border-border-strong caret-blue placeholder:text-border-strong text-black hover:border-black focus:border-black h-14 w-full border bg-white px-5 outline-none transition-colors';

type InviteFieldProps = Omit<ComponentProps<'input'>, 'name'> & { name: 'name' | 'email'; label: string };

/** A labelled box, with what is wrong with it at the end of its label. */
export const InviteField: FC<InviteFieldProps> = ({ name, label, className, ...props }) => {
  const id = useId();
  const {
    register,
    formState: { errors },
  } = useFormContext<InviteForm>();
  const error = errors[name]?.message;

  return (
    <div className={className}>
      <div className="mb-2 flex justify-between gap-3">
        <label htmlFor={id} className="type-link text-black">
          {label}
        </label>
        <Conditional.If condition={!!error}>
          <span id={`${id}-error`} role="alert" className="type-body text-danger">
            {error}
          </span>
        </Conditional.If>
      </div>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(FIELD, error && 'border-danger hover:border-danger focus:border-danger', props.dir === 'ltr' && 'rtl:text-end')}
        {...register(name)}
        {...props}
      />
    </div>
  );
};
