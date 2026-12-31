'use client';

import { useCallback, useRef, useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaWhatsapp } from 'react-icons/fa6';
import { RiLockLine, RiTimeLine } from 'react-icons/ri';
import { useSiteSettings } from '@/components/providers/site-settings-provider';
import { buttonVariants } from '@/components/ui/button';
import {
  buildBookingMessage,
  buildWhatsAppLink,
  type BookingTime,
} from '@/lib/whatsapp';
import {
  bookingSchema,
  collectFieldErrors,
  type FormErrorCode,
} from '@/schemas/client';
import type { Locale } from '@/types';
import { errorProps, fieldClass, FormField } from './form-field';
import { RedirectOverlay } from './redirect-overlay';

type ServiceOption = { slug: string; title: string };
type DoctorOption = { slug: string; name: string };

type BookingFormProps = {
  services: ServiceOption[];
  doctors: DoctorOption[];
  defaultService?: string;
  defaultDoctor?: string;
};

type Values = {
  name: string;
  phone: string;
  service: string;
  doctor: string;
  date: string;
  time: BookingTime;
  notes: string;
};

const TIME_OPTIONS: BookingTime[] = ['afternoon', 'evening', 'flexible'];

/**
 * Appointment request form. Validation happens with Zod on the client; valid input
 * is turned into a prefilled WhatsApp message (no data is stored on the site).
 */
export function BookingForm({
  services,
  doctors,
  defaultService,
  defaultDoctor,
}: BookingFormProps) {
  const { settings } = useSiteSettings();
  const locale = useLocale() as Locale;
  const t = useTranslations('book');
  const tf = useTranslations('forms');
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({
    name: '',
    phone: '',
    service:
      defaultService && services.some((s) => s.slug === defaultService)
        ? defaultService
        : '',
    doctor:
      defaultDoctor && doctors.some((d) => d.slug === defaultDoctor)
        ? defaultDoctor
        : '',
    date: '',
    time: 'afternoon',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<string, FormErrorCode>>>(
    {}
  );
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
    const result = bookingSchema.safeParse(values);
    if (!result.success) {
      const next = collectFieldErrors(result.error);
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first)
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus();
      return;
    }
    const data = result.data;
    const serviceTitle =
      services.find((service) => service.slug === data.service)?.title ??
      data.service;
    const doctorName = data.doctor
      ? (doctors.find((doctor) => doctor.slug === data.doctor)?.name ?? '')
      : '';
    setWhatsappUrl(
      buildWhatsAppLink({
        phone: settings.whatsappNumber,
        message: buildBookingMessage(locale, {
          name: data.name,
          phone: data.phone,
          service: serviceTitle,
          doctor: doctorName,
          date: data.date,
          time: data.time,
          notes: data.notes,
        }),
      })
    );
  };

  const inputClass = (key: keyof Values) =>
    fieldClass(Boolean(errors[key]), 'h-12');

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            id="booking-name"
            label={t('form.name')}
            required
            error={errorText(errors.name)}
          >
            <input
              id="booking-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update('name', event.target.value)}
              placeholder={t('form.namePlaceholder')}
              className={inputClass('name')}
              {...errorProps('booking-name', errors.name)}
            />
          </FormField>

          <FormField
            id="booking-phone"
            label={t('form.phone')}
            required
            error={errorText(errors.phone)}
          >
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              value={values.phone}
              onChange={(event) => update('phone', event.target.value)}
              placeholder={t('form.phonePlaceholder')}
              className={inputClass('phone')}
              {...errorProps('booking-phone', errors.phone)}
            />
          </FormField>

          <FormField
            id="booking-service"
            label={t('form.service')}
            required
            error={errorText(errors.service)}
          >
            <select
              id="booking-service"
              name="service"
              value={values.service}
              onChange={(event) => update('service', event.target.value)}
              className={inputClass('service')}
              {...errorProps('booking-service', errors.service)}
            >
              <option value="">{t('form.selectService')}</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="booking-doctor"
            label={t('form.doctor')}
            error={errorText(errors.doctor)}
          >
            <select
              id="booking-doctor"
              name="doctor"
              value={values.doctor}
              onChange={(event) => update('doctor', event.target.value)}
              className={inputClass('doctor')}
              {...errorProps('booking-doctor', errors.doctor)}
            >
              <option value="">{t('form.selectDoctor')}</option>
              {doctors.map((doctor) => (
                <option key={doctor.slug} value={doctor.slug}>
                  {doctor.name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="booking-date"
            label={t('form.date')}
            required
            error={errorText(errors.date)}
            className="md:col-span-2"
          >
            <input
              id="booking-date"
              name="date"
              type="date"
              dir="ltr"
              value={values.date}
              onChange={(event) => update('date', event.target.value)}
              className={inputClass('date')}
              {...errorProps('booking-date', errors.date)}
            />
          </FormField>

          <fieldset className="md:col-span-2">
            <legend className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
              <RiTimeLine className="size-4 text-sky-strong" aria-hidden />
              {t('form.time')}
              <span aria-hidden className="text-destructive">
                *
              </span>
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {TIME_OPTIONS.map((option) => (
                <label key={option} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name="time"
                    value={option}
                    checked={values.time === option}
                    onChange={() => update('time', option)}
                    className="peer sr-only"
                    {...(errors.time
                      ? { 'aria-describedby': 'booking-time-error' }
                      : {})}
                  />
                  <span className="flex h-full min-h-12 items-center justify-center rounded-2xl border border-border bg-background px-3 py-3 text-center text-xs leading-5 font-semibold text-foreground transition-all duration-200 peer-checked:border-sky peer-checked:bg-sky-pale peer-checked:text-navy peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 sm:text-sm">
                    {t(`form.timeOptions.${option}`)}
                  </span>
                </label>
              ))}
            </div>
            {errors.time ? (
              <p
                id="booking-time-error"
                role="alert"
                className="mt-1.5 text-xs leading-5 font-medium text-destructive"
              >
                {errorText(errors.time)}
              </p>
            ) : null}
          </fieldset>

          <FormField
            id="booking-notes"
            label={t('form.notes')}
            error={errorText(errors.notes)}
            className="md:col-span-2"
          >
            <textarea
              id="booking-notes"
              name="notes"
              rows={4}
              value={values.notes}
              onChange={(event) => update('notes', event.target.value)}
              placeholder={t('form.notesPlaceholder')}
              className={fieldClass(
                Boolean(errors.notes),
                'min-h-28 resize-y py-3 leading-7'
              )}
              {...errorProps('booking-notes', errors.notes)}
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
