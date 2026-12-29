import { useState } from 'react';
import { useSearchParams } from 'react-router';

import { FormProvider, useForm } from 'react-hook-form';

import { Conditional } from '@components/utils';

import type { Billing, PlanId } from '@app-types';

import { useRequestInviteMutation } from '@hooks/mutations';
import { useAppTranslation, useAuth } from '@hooks/shared';

import { PLANS } from '@constants';
import { dollars, formResolver, priceOf } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';
import { InviteField, type InviteForm, type InviteMessages, inviteSchema } from '@views/invite';
import { BillingSwitch } from '@views/pricing';
import { ArrowLink, siteButton } from '@views/site';

/** A place in the line, for whichever plan brought the person here. */
function InvitePage() {
  const { t, currentLanguage: language } = useAppTranslation('site');
  const { currentUser } = useAuth();
  const [params] = useSearchParams();
  const request = useRequestInviteMutation();
  const [plan, setPlan] = useState<PlanId>(() => PLANS.find(({ id }) => id === params.get('plan'))?.id ?? 'pro');
  const [billing, setBilling] = useState<Billing>(params.get('billing') === 'yearly' ? 'yearly' : 'monthly');
  const [done, setDone] = useState<(InviteForm & { place: number }) | null>(null);
  const form = useForm<InviteForm>({
    defaultValues: { name: currentUser?.name ?? '', email: currentUser?.email ?? '' },
    resolver: formResolver<InviteForm>(inviteSchema(t('invite', { returnObjects: true }) as unknown as InviteMessages)),
    mode: 'onTouched',
  });
  const isBusy = (request.error as { message?: string } | null)?.message === 'busy';

  const handleSubmit = form.handleSubmit((typed) =>
    request.mutate({ ...typed, plan, billing }, { onSuccess: (place) => setDone({ ...typed, place }) }),
  );

  return (
    <div className="desktop:grid-cols-split-wide tablet:grid-cols-split-flip grid grow">
      <div className="tablet:block relative hidden overflow-hidden bg-black">
        <img src="/stories/mountains-large.jpg" alt="" className="develop absolute inset-0 size-full object-cover" />
        <span aria-hidden className="light-up light-on absolute inset-y-0 end-0 w-1.5" />
      </div>
      <div className="desktop:px-28 tablet:px-13.5 desktop:py-28 px-7 py-16">
        <Conditional>
          <Conditional.If condition={!!done}>
            <div role="status" className="max-w-120">
              <p className="type-link text-fg-muted">{t('invite.place')}</p>
              <p className="rise-in type-count text-black">{done?.place}</p>
              <h1 className="type-title rise-in mt-8 text-black [--step:1]">{t('invite.done', { name: done?.name.split(' ')[0] })}</h1>
              <p className="type-body text-fg-muted rise-in mt-4 [--step:2]">{t('invite.doneText', { email: done?.email })}</p>
              <ArrowLink href={FULL_ROUTES_PATH.SITE.STORIES} className="rise-in mt-10 [--step:3]">
                {t('invite.stories')}
              </ArrowLink>
            </div>
          </Conditional.If>
          <Conditional.Else>
            <FormProvider {...form}>
              <form noValidate onSubmit={(event) => void handleSubmit(event)} className="max-w-120">
                <h1 className="type-title rise-in text-black">{t('invite.title')}</h1>
                <p className="type-body text-fg-muted rise-in mt-4 [--step:1]">{t('invite.text')}</p>
                <div className="rise-in mt-10 flex flex-col gap-6 [--step:2]">
                  <InviteField name="name" label={t('invite.name')} placeholder={t('invite.namePlaceholder')} autoComplete="name" />
                  <InviteField name="email" label={t('invite.email')} type="email" autoComplete="email" dir="ltr" />
                  <fieldset>
                    <legend className="type-link mb-3 text-black">{t('invite.plan')}</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {PLANS.map((option) => (
                        <label
                          key={option.id}
                          className="bg-mist hover:bg-silver has-focus-visible:outline-blue cursor-pointer px-3 py-4 text-center text-black transition-colors has-checked:bg-black has-checked:text-white has-focus-visible:outline-3"
                        >
                          <input
                            type="radio"
                            name="plan"
                            checked={plan === option.id}
                            onChange={() => setPlan(option.id)}
                            className="sr-only"
                          />
                          <span className="type-name block">{t(`pricing.${option.id}.name`)}</span>
                          <span className="type-small mt-1 block">{dollars(priceOf(option, billing), language)}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <BillingSwitch value={billing} onChange={setBilling} />
                </div>
                <Conditional.If condition={request.isError}>
                  <p role="alert" className="type-body text-danger mt-6">
                    {t(isBusy ? 'invite.busy' : 'invite.failed')}
                  </p>
                </Conditional.If>
                <button type="submit" disabled={request.isPending} className={siteButton({ className: 'mt-8 min-h-12 w-full' })}>
                  {t('invite.submit')}
                </button>
              </form>
            </FormProvider>
          </Conditional.Else>
        </Conditional>
      </div>
    </div>
  );
}

export default InvitePage;
