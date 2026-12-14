import { useEffect, useState } from "react";
export type UiPreference = "external_links" | "servers_first";
const listeners = new Set<() => void>();
export function readUiPreference(key: UiPreference): boolean {
  try { return localStorage.getItem("steamcord_" + key) === "true"; } catch { return false; }
}
export function setUiPreference(key: UiPreference, value: boolean) {
  try { localStorage.setItem("steamcord_" + key, String(value)); } catch { return; }
  for (const listener of listeners) listener();
}
export function useUiPreference(key: UiPreference): [boolean, (v: boolean) => void] {
  const [value, setValue] = useState(() => readUiPreference(key));
  useEffect(() => { const update = () => setValue(readUiPreference(key)); listeners.add(update); update(); return () => { listeners.delete(update); }; }, [key]);
  return [value, v => setUiPreference(key, v)];
}
// #120 : MP d'abord partout (QAM et vue agrandie), comme sur console ; le
// réglage « Serveurs d'abord » rend l'ordre inverse aux deux vues.
export function sourceOrder(serversFirst: boolean): ("servers" | "dms")[] {
  return serversFirst ? ["servers", "dms"] : ["dms", "servers"];
}
export type NavItem = "dms" | "friends" | "servers" | "conversations" | "events" | "call";
const HIDDEN_NAV_KEY = "steamcord_hidden_nav";
export function readHiddenNav(): Set<NavItem> {
  try {
    const list = JSON.parse(localStorage.getItem(HIDDEN_NAV_KEY) || "[]");
    return new Set(Array.isArray(list) ? list : []);
  } catch { return new Set(); }
}
export function setNavHidden(item: NavItem, hidden: boolean) {
  const next = readHiddenNav();
  if (hidden) next.add(item); else next.delete(item);
  try { localStorage.setItem(HIDDEN_NAV_KEY, JSON.stringify([...next])); } catch { return; }
  for (const listener of listeners) listener();
}
export function useHiddenNav(): Set<NavItem> {
  const [value, setValue] = useState(readHiddenNav);
  useEffect(() => { const update = () => setValue(readHiddenNav()); listeners.add(update); update(); return () => { listeners.delete(update); }; }, []);
  return value;
}
export function navOrder(serversFirst: boolean): NavItem[] {
  const [first, second] = sourceOrder(serversFirst);
  return [first, "friends", second, "conversations", "events", "call"];
}
