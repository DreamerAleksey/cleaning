"use client";

import { FormEvent, useMemo, useState } from "react";

import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import {
  calculatorTypes,
  company,
  formatPrice,
  windowPricePerSash,
} from "@/lib/content";

type CalcType = (typeof calculatorTypes)[number]["id"];
type Rooms = 1 | 2 | 3 | 4;

const inputClass =
  "w-full rounded-2xl border border-[var(--color-ink)]/10 bg-[var(--background)] px-4 py-3.5 outline-none transition placeholder:text-[var(--color-muted)]/70 focus:border-[var(--color-brand)] focus:bg-white focus:ring-4 focus:ring-[var(--color-brand)]/10";

const stepperClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-surface)] text-lg font-semibold transition hover:bg-[var(--color-brand)] hover:text-[var(--color-card)] disabled:opacity-40 disabled:hover:bg-[var(--color-surface)] disabled:hover:text-current";

export function Calculator() {
  const [typeId, setTypeId] = useState<CalcType>("support");
  const [rooms, setRooms] = useState<Rooms>(1);
  const [windows, setWindows] = useState(0);
  const [sent, setSent] = useState(false);

  const estimate = useMemo(() => {
    const type = calculatorTypes.find((item) => item.id === typeId)!;
    return type.prices[rooms] + windows * windowPricePerSash;
  }, [typeId, rooms, windows]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card-soft flex flex-col items-center rounded-[2rem] p-10 text-center">
        <span className="modal-panel flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-brand)] text-[var(--color-card)]">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold">Заявка принята</h3>
        <p className="mt-2 text-[var(--color-muted)]">
          Ориентировочная сумма: <strong>{formatPrice(estimate)}</strong>.{" "}
          {company.formNote}
        </p>
        <p className="mt-3 max-w-md text-xs text-[var(--color-muted)]">
          Точную стоимость менеджер назовёт после осмотра объекта или по
          фото/видео помещения.
        </p>
        <Button type="button" className="mt-6" onClick={() => setSent(false)}>
          Рассчитать ещё раз
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-soft rounded-[2rem] p-5 sm:p-8">
      <div className="grid gap-7">
        <fieldset>
          <legend className="text-sm font-semibold">1. Тип уборки</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {calculatorTypes.map((type) => {
              const active = typeId === type.id;
              return (
                <label
                  key={type.id}
                  className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 transition ${
                    active
                      ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-card)]"
                      : "border-[var(--color-ink)]/10 hover:border-[var(--color-ink)]/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    className="sr-only"
                    checked={active}
                    onChange={() => setTypeId(type.id)}
                  />
                  <span className="text-sm font-semibold">{type.label}</span>
                  <span
                    className={`mt-1 text-xs ${
                      active ? "text-white/70" : "text-[var(--color-muted)]"
                    }`}
                  >
                    от {type.from} руб.
                  </span>
                  {active ? (
                    <span className="absolute bottom-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-card)] text-[var(--color-brand)]">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold">2. Количество комнат</legend>
          <div className="mt-3 grid grid-cols-4 gap-1 rounded-full bg-[var(--color-surface)] p-1">
            {([1, 2, 3, 4] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={rooms === value}
                onClick={() => setRooms(value)}
                className={`rounded-full px-3 py-2.5 text-sm font-semibold transition ${
                  rooms === value
                    ? "bg-[var(--color-card)] text-[var(--color-brand)] shadow-sm"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                {value} комн.
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--color-muted)]">
            Для 5+ комнат или расчёта по м² — оставьте заявку, менеджер уточнит
            стоимость.
          </p>
        </fieldset>

        <div>
          <p className="text-sm font-semibold">3. Мойка окон (створок)</p>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              aria-label="Меньше створок"
              className={stepperClass}
              disabled={windows === 0}
              onClick={() => setWindows((v) => Math.max(0, v - 1))}
            >
              −
            </button>
            <span className="min-w-10 text-center font-display text-2xl font-semibold">
              {windows}
            </span>
            <button
              type="button"
              aria-label="Больше створок"
              className={stepperClass}
              onClick={() => setWindows((v) => v + 1)}
            >
              +
            </button>
            <span className="text-sm text-[var(--color-muted)]">
              × {windowPricePerSash} руб.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 rounded-[1.5rem] bg-[var(--color-brand-strong)] px-6 py-5 text-[var(--color-card)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-soft)]">
              Ориентировочная стоимость
            </p>
            <p
              key={estimate}
              className="modal-panel mt-1 font-display text-4xl font-semibold tracking-tight text-white"
            >
              {formatPrice(estimate)}
              <sup className="ml-0.5 align-super text-lg text-[var(--color-accent-soft)]">
                *
              </sup>
            </p>
          </div>
          <p className="max-w-[14rem] text-xs text-white/65">
            {company.discountNote}
          </p>
          <p className="w-full border-t border-white/15 pt-3 text-xs leading-relaxed text-white/75">
            * {company.priceDisclaimer}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">Имя</span>
            <input
              name="name"
              required
              autoComplete="name"
              className={inputClass}
              placeholder="Ваше имя"
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="font-medium">Телефон</span>
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              className={inputClass}
              placeholder="+375 __ ___-__-__"
            />
          </label>
        </div>
      </div>

      <Button type="submit" withArrow className="mt-6 w-full !justify-between">
        Оставить заявку на расчёт
      </Button>
    </form>
  );
}
