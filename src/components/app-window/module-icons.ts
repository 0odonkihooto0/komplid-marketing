import {
  Gauge, FileCheck2, Scale, FileSignature, NotebookPen, Camera, Building2, MessagesSquare,
  MessageCircle, Box, CalendarRange, Truck, PackageCheck, ShieldCheck, HardHat, BarChart3, Bot,
  Sun, Inbox, Layers, FolderOpen, Library, Users, Settings2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Значок на пункт меню приложения. Ключ — id модуля из данных главной:
 * номера 01–17 — модули объекта, слова — семь общих разделов над объектами.
 */
export const MODULE_ICONS: Record<string, LucideIcon> = {
  '01': Gauge, '02': FileCheck2, '03': Scale, '04': FileSignature, '05': NotebookPen,
  '06': Camera, '07': Building2, '08': MessagesSquare, '09': MessageCircle, '10': Box,
  '11': CalendarRange, '12': Truck, '13': PackageCheck, '14': ShieldCheck, '15': HardHat,
  '16': BarChart3, '17': Bot,
  day: Sun, inbox: Inbox, objects: Layers, documents: FolderOpen, library: Library,
  people: Users, cabinet: Settings2,
};

export const FALLBACK_ICON: LucideIcon = FolderOpen;
