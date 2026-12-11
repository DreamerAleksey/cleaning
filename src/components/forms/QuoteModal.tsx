"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";

type QuoteModalProps = {
  label?: string;
  variant?: "primary" | "secondary" | "ghost" | "light";
  withArrow?: boolean;
  className?: string;
};

export function QuoteModal({
  label = "Заказать услугу",
  variant = "primary",
  withArrow = false,
  className = "",
}: QuoteModalProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const modal =
    open
      ? createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label="Оформить заказ"
          >
            <button
              type="button"
              aria-label="Закрыть"
              className="modal-backdrop absolute inset-0 bg-[#1c1b19]/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div className="modal-panel relative z-10 w-full max-w-md">
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface)] text-[var(--color-ink)] transition hover:rotate-90 hover:bg-[var(--color-accent-soft)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
              <LeadForm
                title="Оформить заказ"
                submitLabel="Отправить заявку"
              />
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <Button
        type="button"
        variant={variant}
        withArrow={withArrow}
        className={className}
        onClick={() => setOpen(true)}
      >
        {label}
      </Button>
      {modal}
    </>
  );
}
