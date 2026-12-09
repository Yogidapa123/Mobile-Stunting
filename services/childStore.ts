import { useSyncExternalStore } from 'react';
import { INITIAL_CHILDREN } from '@/constants/children';
import { addChild as postChild } from '@/services/api';
import { Child } from '@/types';
import { getMeasurements, measurementFromText } from '@/utils/growth';

let children: Child[] = INITIAL_CHILDREN;

export type ChildDraft = Omit<Child, 'id' | 'photo'>;
let draft: ChildDraft | null = null;

/** Form data collected on the first step, waiting for the photo step. */
export function setDraft(d: ChildDraft | null) {
  draft = d;
}

export function getDraft(): ChildDraft | null {
  return draft;
}

export function getChildById(id: string): Child | undefined {
  return children.find((c) => c.id === id);
}

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/** Adds a child locally and sends it to the REST API (best effort). */
export function addChild(data: Omit<Child, 'id'>): Child {
  const child: Child = { ...data, id: String(Date.now()) };
  children = [...children, child];
  emit();
  postChild(data).catch(() => {});
  return child;
}

export function deleteChild(id: string) {
  children = children.filter((c) => c.id !== id);
  emit();
}

/** Updates a child; a changed age / weight & height is recorded as a new measurement. */
export function updateChild(id: string, patch: Partial<Omit<Child, 'id'>>) {
  children = children.map((c) => {
    if (c.id !== id) return c;
    const next: Child = { ...c, ...patch };
    const changed =
      (patch.weightHeight !== undefined && patch.weightHeight !== c.weightHeight) ||
      (patch.ageLabel !== undefined && patch.ageLabel !== c.ageLabel);
    if (changed) {
      const m = measurementFromText(next.ageLabel, next.weightHeight ?? '');
      if (m) next.measurements = [...getMeasurements(c), m];
    }
    return next;
  });
  emit();
}

export function useChildren(): Child[] {
  return useSyncExternalStore(subscribe, () => children, () => children);
}
