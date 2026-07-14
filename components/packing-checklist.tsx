"use client";

import { useEffect, useRef, useState } from "react";
import type { PackingCategory } from "@/lib/trip-data";

const STORAGE_KEY = "survival-fishing-packing";

function readSavedState(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object") return {};
    return Object.fromEntries(
      Object.entries(parsed).filter(
        (entry): entry is [string, boolean] => typeof entry[1] === "boolean",
      ),
    );
  } catch {
    // Sérült mentés (kézzel szerkesztett / régi formátum): tiszta lappal indulunk.
    return {};
  }
}

export function PackingChecklist({ categories }: { categories: PackingCategory[] }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const resetTriggerRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const wasConfirmingRef = useRef(false);

  useEffect(() => {
    setChecked(readSavedState());
    setLoaded(true);
  }, []);

  // A megerősítő gombpár lecseréli a kattintott gombot, ezért a fókuszt kézzel
  // visszük a biztonságos opcióra, bezárás után pedig vissza az indító gombra.
  useEffect(() => {
    if (confirmingReset) {
      cancelRef.current?.focus();
    } else if (wasConfirmingRef.current) {
      resetTriggerRef.current?.focus();
    }
    wasConfirmingRef.current = confirmingReset;
  }, [confirmingReset]);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked, loaded]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reset = () => {
    setChecked({});
    setConfirmingReset(false);
  };

  const cancelOnEscape = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Escape") setConfirmingReset(false);
  };

  const allItems = categories.flatMap((category) => category.items);
  const packedCount = allItems.filter((item) => checked[item.id]).length;
  const totalCount = allItems.length;
  const allPacked = packedCount === totalCount;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 rounded-2xl border border-jungle-700/60 bg-jungle-900/70 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <p aria-live="polite" className="font-medium">
            {allPacked
              ? "🎉 Minden bepakolva — indulhat a kaland!"
              : `${packedCount} / ${totalCount} tétel bepakolva`}
          </p>
          <div aria-hidden="true" className="mt-2 h-2 overflow-hidden rounded-full bg-jungle-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-lime-500 transition-all"
              style={{ width: `${totalCount === 0 ? 0 : (packedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
        {confirmingReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={reset}
              onKeyDown={cancelOnEscape}
              className="rounded-lg bg-red-900/80 px-4 py-2 text-sm font-medium text-red-100 transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Igen, ürítsd a listát
            </button>
            <button
              type="button"
              ref={cancelRef}
              onClick={() => setConfirmingReset(false)}
              onKeyDown={cancelOnEscape}
              className="rounded-lg border border-jungle-600 px-4 py-2 text-sm font-medium transition-colors hover:bg-jungle-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Mégse
            </button>
          </div>
        ) : (
          <button
            type="button"
            ref={resetTriggerRef}
            onClick={() => setConfirmingReset(true)}
            disabled={packedCount === 0}
            className="self-start rounded-lg border border-jungle-600 px-4 py-2 text-sm font-medium transition-colors hover:bg-jungle-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
          >
            Lista ürítése
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => {
          const categoryPacked = category.items.filter((item) => checked[item.id]).length;
          return (
            <fieldset
              key={category.id}
              className="rounded-2xl border border-jungle-700/60 bg-jungle-900/70 p-5"
            >
              <legend className="rounded-full border border-jungle-700/60 bg-jungle-800 px-4 py-1.5 font-display text-lg font-semibold">
                <span aria-hidden="true">{category.emoji}</span> {category.title}{" "}
                <span className="text-sm font-normal text-jungle-300">
                  ({categoryPacked}/{category.items.length})
                </span>
              </legend>
              <ul className="mt-2 flex flex-col gap-1">
                {category.items.map((item) => {
                  const isChecked = Boolean(checked[item.id]);
                  return (
                    <li key={item.id}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-jungle-800/60 has-focus-visible:outline-2 has-focus-visible:outline-amber-400">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggle(item.id)}
                          className="mt-1 size-4 shrink-0 accent-amber-500 focus-visible:outline-none"
                        />
                        <span>
                          <span
                            className={
                              isChecked ? "text-jungle-400 line-through" : "text-jungle-100"
                            }
                          >
                            {item.name}
                          </span>
                          {item.essential && (
                            <span className="ml-2 inline-block rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-300">
                              létfontosságú
                            </span>
                          )}
                          {item.note && (
                            <span className="mt-0.5 block text-sm text-jungle-300">
                              {item.note}
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          );
        })}
      </div>
    </div>
  );
}
