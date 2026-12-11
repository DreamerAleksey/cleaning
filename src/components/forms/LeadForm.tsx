"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { company } from "@/lib/content";

type LeadFormProps = {
  title?: string;
  submitLabel?: string;
  className?: string;
};

const inputClass =
  "w-full rounded-2xl border border-[var(--color-ink)]/10 bg-[var(--background)] px-4 py-3.5 text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-brand)] focus:bg-white focus:ring-4 focus:ring-[var(--color-brand)]/10";

export function LeadForm({
  title = "Оставить заявку",
  submitLabel = "Отправить",
  className = "",
}: LeadFormProps) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div
        className={`card-soft flex flex-col items-center rounded-[2rem] p-8 text-center ${className}`}
      >
        <span className="modal-panel flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-brand)] text-[var(--color-card)]">
          <CheckIcon className="h-8 w-8" />
        </span>
        <p className="mt-5 text-xl font-semibold text-[var(--color-ink)]">
          Данные успешно отправлены. Спасибо!
        </p>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          {company.formNote}
        </p>
        <button
          type="button"
          className="mt-5 text-sm font-semibold text-[var(--color-brand)] underline underline-offset-4"
          onClick={() => setSent(false)}
        >
          Отправить ещё раз
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`card-soft rounded-[2rem] p-6 sm:p-8 ${className}`}
    >
      <h3 className="pr-10 text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-[var(--color-muted)]">{company.formNote}</p>

      <div className="mt-6 grid gap-3.5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">Ваше имя</span>
            <input
              name="name"
              required
              autoComplete="name"
              className={inputClass}
              placeholder="Как к вам обращаться"
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">Ваш телефон</span>
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              className={inputClass}
              placeholder="+375 (29) ___-__-__"
            />
          </label>
        </div>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">Комментарий</span>
          <textarea
            name="message"
            rows={3}
            className={`${inputClass} resize-none`}
            placeholder="Тип уборки, адрес, удобное время"
          />
        </label>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[var(--color-muted)]">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-brand)]"
          />
          <span>
            Я подтверждаю ознакомление с политикой обработки персональных данных
            и даю согласие на их обработку
          </span>
        </label>
      </div>

      <Button type="submit" withArrow className="mt-6 w-full !justify-between">
        {submitLabel}
      </Button>
    </form>
  );
}
