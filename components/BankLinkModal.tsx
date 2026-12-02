'use client';

import React, { useState } from 'react';
import { X, Landmark } from 'lucide-react';
import { BankAccount } from '@/data/types';
import { getDictionary, Lang } from '@/lib/i18n';

const BANKS = ['Vietcombank', 'VietinBank', 'BIDV', 'Agribank', 'Techcombank', 'MB Bank', 'ACB', 'TPBank'];

export const maskAccount = (n: string) => `••••${n.slice(-4)}`;

interface BankLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  bankAccount: BankAccount | null;
  onLink: (account: BankAccount) => void;
  onUnlink: () => void;
  currentLang?: Lang;
}

export const BankLinkModal: React.FC<BankLinkModalProps> = ({
  isOpen,
  onClose,
  bankAccount,
  onLink,
  onUnlink,
  currentLang = 'vi',
}) => {
  const [bankName, setBankName] = useState(BANKS[0]);
  const [accountNumber, setAccountNumber] = useState('');
  const [holderName, setHolderName] = useState('');

  const t = getDictionary(currentLang);

  if (!isOpen) return null;

  const accountValid = /^\d{6,19}$/.test(accountNumber);
  const canSubmit = accountValid && holderName.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onLink({
      bankName,
      accountNumber,
      holderName: holderName.trim().toUpperCase(),
      linkedAt: new Date().toISOString(),
    });
    setAccountNumber('');
    setHolderName('');
    onClose();
  };

  const handleUnlink = () => {
    if (confirm(t.more.bankUnlinkConfirm)) {
      onUnlink();
      onClose();
    }
  };

  const inputCls =
    'mt-1 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-emerald-500 focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl overflow-hidden max-h-[90vh] text-left">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-slate-100 p-1.5 text-slate-500 hover:bg-slate-200"
          aria-label={t.common.close}
        >
          <X size={16} />
        </button>

        <div className="flex items-center gap-2 border-b pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
            <Landmark size={18} />
          </div>
          <h3 className="text-sm font-bold text-slate-800">{t.more.bankTitle}</h3>
        </div>

        {bankAccount ? (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-emerald-50/80 border border-emerald-100 p-3 text-xs space-y-1">
              <p className="font-bold text-[#1E4D3E]">{bankAccount.bankName}</p>
              <p className="font-mono text-slate-700">{maskAccount(bankAccount.accountNumber)}</p>
              <p className="text-slate-600">{bankAccount.holderName}</p>
            </div>
            <button
              onClick={handleUnlink}
              className="w-full rounded-2xl border border-red-200 bg-red-50 py-2.5 text-xs font-bold text-red-600 hover:bg-red-100"
            >
              {t.more.bankUnlinkBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <label className="block text-[11px] font-semibold text-slate-600">
              {t.more.bankLabel}
              <select value={bankName} onChange={(e) => setBankName(e.target.value)} className={inputCls}>
                {BANKS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-[11px] font-semibold text-slate-600">
              {t.more.bankAccountLabel}
              <input
                inputMode="numeric"
                autoComplete="off"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, '').slice(0, 19))}
                className={inputCls}
              />
              {accountNumber && !accountValid && (
                <span className="mt-1 block text-[10px] font-normal text-red-600">{t.more.bankInvalidAccount}</span>
              )}
            </label>
            <label className="block text-[11px] font-semibold text-slate-600">
              {t.more.bankHolderLabel}
              <input
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
                className={`${inputCls} uppercase`}
              />
            </label>
            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full rounded-2xl bg-[#1E4D3E] py-2.5 text-xs font-bold text-white hover:bg-[#16392E] disabled:opacity-40"
            >
              {t.more.bankLinkBtn}
            </button>
          </form>
        )}

        <p className="mt-3 text-center text-[10px] text-slate-400">{t.more.bankDemoNote}</p>
      </div>
    </div>
  );
};
