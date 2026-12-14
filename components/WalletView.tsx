import React, { useState } from 'react';
import { Transaction, User } from '../types';
import { Button } from './Button';
import { Modal } from './Modal';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  ExternalLink, 
  Scale, 
  Droplets,
  Wallet,
  History,
  CheckCircle2,
  Clock,
  Download
} from 'lucide-react';

interface WalletViewProps {
  user: User;
  transactions: Transaction[];
  trustPoolBalance: number;
  onDeposit: (amount: number) => void;
  onWithdraw?: (amount: number, bankName: string, accountNumber: string) => void;
}

export const WalletView: React.FC<WalletViewProps> = ({ 
  user, 
  transactions, 
  trustPoolBalance, 
  onDeposit,
  onWithdraw
}) => {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState<string>('50000');
  const [withdrawAmount, setWithdrawAmount] = useState<string>('10000');
  const [bankName, setBankName] = useState<string>('Guaranty Trust Bank (GTBank)');
  const [accountNumber, setAccountNumber] = useState<string>('0123456789');
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const escrowLocked = 40000;
  const availableToWithdraw = Math.max(0, user.balance - escrowLocked);

  const handleDeposit = () => {
    const amount = parseInt(depositAmount.replace(/,/g, ''), 10);
    if (isNaN(amount) || amount <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      onDeposit(amount);
      setIsProcessing(false);
      setIsDepositModalOpen(false);
    }, 600);
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(withdrawAmount.replace(/,/g, ''), 10);
    if (isNaN(amount) || amount < 500) {
      setWithdrawError('Minimum withdrawal amount is ₦500.');
      return;
    }
    if (amount > availableToWithdraw) {
      setWithdrawError(`You can withdraw up to ₦${availableToWithdraw.toLocaleString()}. Active escrow funds remain protected until milestone sign-off.`);
      return;
    }
    if (accountNumber.trim().length < 10) {
      setWithdrawError('Enter a valid 10-digit Nigerian NUBAN account number.');
      return;
    }

    setWithdrawError(null);
    setIsProcessing(true);
    setTimeout(() => {
      if (onWithdraw) {
        onWithdraw(amount, bankName, accountNumber.trim());
      }
      setIsProcessing(false);
      setIsWithdrawModalOpen(false);
    }, 600);
  };

  const handleDownloadCsv = () => {
    const headers = ['Date', 'Type', 'Description', 'Amount (NGN)', 'Status', 'Reference'];
    const rows = transactions.map(t => [
      t.date,
      t.type,
      `"${t.description.replace(/"/g, '""')}"`,
      t.amount.toString(),
      t.status,
      t.hash
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `aquaflow-ledger-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatTxType = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit': return 'Deposit';
      case 'release': return 'Milestone Release';
      case 'trust_pool_fee': return 'Trust Pool (1%)';
      case 'withdrawal': return 'Bank Transfer';
      default: return 'Payment';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">AquaFlow Wallet</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your available Naira balance, tuition held safely in escrow, and community trust contributions.
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <Button 
            variant="outline" 
            icon={<ArrowDownLeft size={16} />} 
            onClick={() => setIsDepositModalOpen(true)}
          >
            Add Funds
          </Button>
          <Button 
            variant="primary" 
            icon={<ArrowUpRight size={16} />} 
            onClick={() => {
              setWithdrawError(null);
              setIsWithdrawModalOpen(true);
            }}
          >
            Withdraw to Bank
          </Button>
        </div>
      </div>

      {/* 3-Column KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Balance */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-400">Total Wallet Balance</p>
              <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1.5 text-white">
                ₦{user.balance.toLocaleString()}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800 text-sky-400 border border-slate-700 shrink-0">
              <Wallet size={20} />
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Available to withdraw</span>
            <span className="font-mono font-semibold text-emerald-400 tabular-nums">
              ₦{availableToWithdraw.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Escrow Protection */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Protected in Escrow</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1.5">
                  ₦{escrowLocked.toLocaleString()}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 shrink-0">
                <Scale size={20} />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Held safely until your Oga Master signs off completed training milestones.
            </p>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '60%' }} />
            </div>
            <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-mono tabular-nums">
              <span>Released: ₦10,000</span>
              <span>Total: ₦50,000</span>
            </div>
          </div>
        </div>

        {/* Community Trust Pool */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Community Trust Pool</p>
                <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 mt-1.5">
                  ₦{trustPoolBalance.toLocaleString()}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                <Droplets size={20} />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              1% of each milestone release funds toolkits and settlement grants for graduating apprentices.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Your contribution this month</span>
            <span className="font-mono font-semibold text-emerald-700 tabular-nums">
              ₦{(user.role === 'OGA' ? 200 : 100).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Transaction Ledger */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <History className="h-4 w-4 text-slate-500" />
              Transaction Ledger
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every deposit, escrow release, and bank transfer recorded chronologically.
            </p>
          </div>
          <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={handleDownloadCsv}>
            Export CSV
          </Button>
        </div>

        {transactions.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-slate-900">No transactions yet</p>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Fund your wallet to enroll in an apprenticeship or receive milestone payouts.
            </p>
            <div className="mt-4">
              <Button size="sm" onClick={() => setIsDepositModalOpen(true)}>Add Funds Now</Button>
            </div>
          </div>
        ) : (
          <>
            {/* Mobile Card List */}
            <div className="md:hidden divide-y divide-slate-100">
              {transactions.slice().reverse().map((tx) => {
                const isCredit = tx.type === 'deposit' || tx.type === 'release';
                return (
                  <div key={tx.id} className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 leading-snug">{tx.description}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {formatTxType(tx.type)} · <span className="font-mono tabular-nums">{tx.date}</span>
                        </p>
                      </div>
                      <span className={`text-sm font-bold font-mono tabular-nums shrink-0 ${isCredit ? 'text-emerald-600' : 'text-slate-900'}`}>
                        {isCredit ? '+' : '-'}₦{tx.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className={`inline-flex items-center gap-1 font-medium ${tx.status === 'success' ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {tx.status === 'success' ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                        {tx.status === 'success' ? 'Completed' : 'Pending'}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{tx.hash}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop Data Grid */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Category</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Description</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Amount</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Status</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Reference</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {transactions.slice().reverse().map((tx) => {
                    const isCredit = tx.type === 'deposit' || tx.type === 'release';
                    return (
                      <tr key={tx.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="px-6 py-3.5 whitespace-nowrap text-xs font-mono tabular-nums text-slate-500">
                          {tx.date}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap text-xs font-medium text-slate-700">
                          {formatTxType(tx.type)}
                        </td>
                        <td className="px-6 py-3.5 text-sm text-slate-900 max-w-xs truncate">
                          {tx.description}
                        </td>
                        <td className={`px-6 py-3.5 whitespace-nowrap text-right text-sm font-semibold font-mono tabular-nums ${isCredit ? 'text-emerald-600' : 'text-slate-900'}`}>
                          {isCredit ? '+' : '-'}₦{tx.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap">
                          {tx.status === 'success' ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                              <CheckCircle2 size={14} /> Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
                              <Clock size={14} /> Pending
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 whitespace-nowrap text-right text-xs font-mono text-slate-500">
                          <a 
                            href={`https://mumbai.polygonscan.com/tx/${tx.hash}`} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="text-sky-600 hover:text-sky-800 inline-flex items-center gap-1"
                          >
                            {tx.hash.slice(0, 10)} <ExternalLink size={12} />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Fund Wallet Modal */}
      <Modal 
        isOpen={isDepositModalOpen} 
        onClose={() => setIsDepositModalOpen(false)} 
        title="Add Funds to AquaFlow"
        subtitle="Top up your balance so you can enroll in courses with milestone protection."
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="deposit-amount" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Amount (NGN)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <span className="text-slate-500 text-sm font-semibold">₦</span>
              </div>
              <input
                id="deposit-amount"
                type="number"
                min={500}
                step={500}
                className="w-full min-h-[44px] pl-8 pr-14 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                placeholder="50000"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
              />
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
                <span className="text-slate-400 text-xs font-semibold">NGN</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              {['15000', '50000', '100000'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDepositAmount(preset)}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-mono text-slate-700"
                >
                  +₦{Number(preset).toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl text-xs text-slate-600 leading-relaxed">
            Your deposit stays in your wallet until you enroll. Once enrolled, funds lock in escrow and release only as milestones are verified.
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsDepositModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleDeposit} isLoading={isProcessing}>
              Confirm ₦{Number(depositAmount || 0).toLocaleString()} Deposit
            </Button>
          </div>
        </div>
      </Modal>

      {/* Withdraw Funds Modal */}
      <Modal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        title="Withdraw to Bank Account"
        subtitle={`Available balance: ₦${availableToWithdraw.toLocaleString()}`}
      >
        <form onSubmit={handleWithdraw} className="space-y-4">
          {withdrawError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {withdrawError}
            </div>
          )}

          <div>
            <label htmlFor="withdraw-bank" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Destination Bank
            </label>
            <select
              id="withdraw-bank"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option>Guaranty Trust Bank (GTBank)</option>
              <option>Access Bank Nigeria</option>
              <option>Zenith Bank</option>
              <option>United Bank for Africa (UBA)</option>
              <option>Kuda Microfinance Bank</option>
              <option>OPay / Moniepoint</option>
            </select>
          </div>

          <div>
            <label htmlFor="withdraw-acct" className="block text-xs font-semibold text-slate-700 mb-1.5">
              10-Digit Account Number (NUBAN)
            </label>
            <input
              id="withdraw-acct"
              type="text"
              maxLength={10}
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="0123456789"
              className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label htmlFor="withdraw-amount" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Withdrawal Amount (NGN)
            </label>
            <input
              id="withdraw-amount"
              type="number"
              min={500}
              max={availableToWithdraw}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsWithdrawModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isProcessing}>
              Request Transfer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
