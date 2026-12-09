import { useSyncExternalStore } from 'react';
import { INITIAL_CHILDREN } from '@/constants/children';
import { addChild as postChild } from '@/services/api';
import { Child } from '@/types';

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
  listeners.forEach((l) => l());
  postChild(data).catch(() => {});
  return child;
}

export function useChildren(): Child[] {
  return useSyncExternalStore(subscribe, () => children, () => children);
}

