'use client';

import React from 'react';
import { MapPin, Calendar, Users, Clock, XCircle, CheckCircle2, CalendarCheck, X } from 'lucide-react';
import { Booking } from '@/data/types';
import { getDictionary, getLanguageMeta, Lang } from '@/lib/i18n';

const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// Shared by the Green Cart (TabRewards) and the "booked services" list in TabMore
export const BookingCard: React.FC<{ booking: Booking; currentLang?: Lang }> = ({ booking: b, currentLang = 'vi' }) => {
  const t = getDictionary(currentLang);
  const langMeta = getLanguageMeta(currentLang);
  const today = localToday();
  const bTrans = t.data.destinations[b.destinationId];
  const bName = bTrans?.name || b.name;
  const bCat = bTrans?.categoryName || b.categoryName;
  const bLoc = t.data.locations[b.location] || b.location;
  const expired = b.status === 'success' && b.serviceDate < today;
  const chip =
    b.status === 'failed'
      ? { cls: 'bg-red-50 text-red-700 border-red-200', icon: <XCircle size={11} />, label: t.rewards.statusFailed }
      : expired
      ? { cls: 'bg-slate-100 text-slate-500 border-slate-200', icon: <Clock size={11} />, label: t.rewards.statusExpired }
      : { cls: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: <CheckCircle2 size={11} />, label: t.rewards.statusSuccess };
  const [y, m, d] = b.serviceDate.split('-').map(Number);
  const serviceDateText = b.serviceDate ? new Date(y, m - 1, d).toLocaleDateString(langMeta.locale) : '—';

  return (
    <div
      className={`overflow-hidden rounded-3xl bg-white shadow-md border border-emerald-950/5 ${b.status === 'failed' || expired ? 'opacity-80' : ''}`}
    >
      <div className="flex">
        <div className="relative w-28 shrink-0 overflow-hidden bg-emerald-900">
          <img src={b.image} alt={bName} className="h-full w-full object-cover opacity-85" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-2 flex flex-col justify-end">
            <span className="text-[9px] font-bold text-emerald-200 uppercase">{bCat}</span>
          </div>
        </div>
        <div className="flex-1 p-3.5 pl-4 text-left space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold ${chip.cls}`}>
              {chip.icon}
              {chip.label}
            </span>
            {b.status === 'success' && (
              <span className="text-[10px] font-bold text-emerald-700">+{b.pointsReward} CB</span>
            )}
          </div>
          <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">{bName}</h4>
          <p className="text-[10px] text-slate-500 flex items-center gap-1">
            <MapPin size={11} />
            {bLoc}
          </p>
          {b.status === 'failed' && (
            <p className="text-[10px] font-semibold text-red-600">
              {b.failReason === 'noGuests' ? t.rewards.failNoGuests : t.rewards.failPastDate}
            </p>
          )}
          <div className="border-t border-dashed border-slate-200 pt-1.5 space-y-0.5 text-[10px] text-slate-500">
            <p className="flex items-center gap-1">
              <Clock size={11} />
              {t.rewards.bookedAtLabel} {new Date(b.bookedAt).toLocaleString(langMeta.locale)}
            </p>
            <p className="flex items-center gap-1">
              <Calendar size={11} />
              {t.rewards.expLabel} {serviceDateText}
            </p>
            <p className="flex items-center gap-1">
              <Users size={11} />
              {t.rewards.guestsLabel}: {b.guests}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const BookedServicesModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  currentLang?: Lang;
}> = ({ isOpen, onClose, bookings, currentLang = 'vi' }) => {
  const t = getDictionary(currentLang);
  if (!isOpen) return null;
  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fadeIn">
        <div className="relative w-full max-w-md rounded-3xl bg-[#F8FAF8] p-5 shadow-2xl max-h-[90vh] flex flex-col text-left">
          <div className="flex items-center justify-between border-b pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                <CalendarCheck size={18} />
              </div>
              <h3 className="text-sm font-bold text-slate-800">{t.rewards.bookingsTitle}</h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
              aria-label={t.common.close}
            >
              <X size={16} />
            </button>
          </div>
          <div className="mt-3 flex-1 overflow-y-auto space-y-3 pr-1">
            {bookings.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">{t.rewards.bookingsEmpty}</p>
            ) : (
              bookings.map((b) => <BookingCard key={b.id} booking={b} currentLang={currentLang} />)
            )}
          </div>
        </div>
      </div>
  );
};
