'use client';

import { useCallback, useRef, useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaWhatsapp } from 'react-icons/fa6';
import { RiLockLine } from 'react-icons/ri';
import { buttonVariants } from '@/components/ui/button';
import { buildContactMessage, buildWhatsAppLink } from '@/lib/whatsapp';
import {
  collectFieldErrors,
  contactSchema,
  type FormErrorCode,
} from '@/schemas/client';
import type { Locale } from '@/types';
import { errorProps, fieldClass, FormField } from './form-field';
import { RedirectOverlay } from './redirect-overlay';

type Values = { name: string; phone: string; subject: string; message: string };

/** Contact form: validates with Zod, then hands the message to WhatsApp (nothing stored). */
export function ContactForm({ whatsappNumber }: { whatsappNumber: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('contact');
  const tf = useTranslations('forms');
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    name: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof Values, FormErrorCode>>
  >({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const update = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const closeOverlay = useCallback(() => setWhatsappUrl(null), []);

  const errorText = (code?: FormErrorCode) => {
    if (!code) return undefined;
    const key = `errors.${code}`;
    return tf.has(key) ? tf(key) : tf('errors.required');
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const next = collectFieldErrors(result.error) as Partial<
        Record<keyof Values, FormErrorCode>
      >;
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first)
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus();
      return;
    }
    setWhatsappUrl(
      buildWhatsAppLink({
        phone: whatsappNumber,
        message: buildContactMessage(locale, result.data),
      })
    );
  };

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="contact-name"
            label={t('form.name')}
            required
            error={errorText(errors.name)}
          >
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
              placeholder={t('form.namePlaceholder')}
              className={fieldClass(Boolean(errors.name), 'h-12')}
              {...errorProps('contact-name', errors.name)}
            />
          </FormField>

          <FormField
            id="contact-phone"
            label={t('form.phone')}
            required
            error={errorText(errors.phone)}
          >
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              value={values.phone}
              onChange={(event) => update('phone', event.target.value)}
              placeholder={t('form.phonePlaceholder')}
              className={fieldClass(Boolean(errors.phone), 'h-12')}
              {...errorProps('contact-phone', errors.phone)}
            />
          </FormField>

          <FormField
            id="contact-subject"
            label={t('form.subject')}
            required
            error={errorText(errors.subject)}
            className="sm:col-span-2"
          >
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={(event) => update('subject', event.target.value)}
              placeholder={t('form.subjectPlaceholder')}
              className={fieldClass(Boolean(errors.subject), 'h-12')}
              {...errorProps('contact-subject', errors.subject)}
            />
          </FormField>

          <FormField
            id="contact-message"
            label={t('form.message')}
            required
            error={errorText(errors.message)}
            className="sm:col-span-2"
          >
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(event) => update('message', event.target.value)}
              placeholder={t('form.messagePlaceholder')}
              className={fieldClass(
                Boolean(errors.message),
                'min-h-32 resize-y py-3 leading-7'
              )}
              {...errorProps('contact-message', errors.message)}
            />
          </FormField>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 text-xs leading-6 text-muted-foreground">
            <p className="flex items-start gap-2">
              <RiLockLine
                className="mt-1 size-4 shrink-0 text-sky-strong"
                aria-hidden
              />
              <span>{tf('privacyNote')}</span>
            </p>
            <p>{tf('requiredMark')}</p>
          </div>
          <button
            type="submit"
            className={buttonVariants({ variant: 'whatsapp', size: 'lg' })}
          >
            <FaWhatsapp className="size-5" aria-hidden />
            {t('form.submit')}
          </button>
        </div>
      </form>

      {whatsappUrl ? (
        <RedirectOverlay url={whatsappUrl} onBack={closeOverlay} />
      ) : null}
    </>
  );
}
