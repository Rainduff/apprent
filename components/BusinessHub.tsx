import React, { useState } from 'react';
import { CRMCustomer, MarketPrice } from '../types';
import { Button } from './Button';
import { Modal } from './Modal';
import { MOCK_CRM_CUSTOMERS, MOCK_MARKET_PRICES } from '../services/mockData';
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Phone, 
  Mail, 
  Plus, 
  Search,
  BarChart3
} from 'lucide-react';

export const BusinessHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'crm' | 'prices'>('crm');
  const [customers, setCustomers] = useState<CRMCustomer[]>(MOCK_CRM_CUSTOMERS);
  const [prices] = useState<MarketPrice[]>(MOCK_MARKET_PRICES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Add customer form state
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custValue, setCustValue] = useState('75000');
  const [custNotes, setCustNotes] = useState('');

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim()) return;
    const newCust: CRMCustomer = {
      id: `cust_${Date.now()}`,
      name: custName.trim(),
      email: custEmail.trim() || 'client@example.ng',
      phone: custPhone.trim() || '08000000000',
      status: 'new',
      lastContact: new Date().toISOString().split('T')[0],
      value: Number(custValue) || 0,
      notes: custNotes.trim() || 'New workshop client inquiry.'
    };
    setCustomers(prev => [newCust, ...prev]);
    setCustName('');
    setCustPhone('');
    setCustEmail('');
    setCustValue('75000');
    setCustNotes('');
    setIsAddModalOpen(false);
  };

  const handleCycleStatus = (id: string) => {
    const order: CRMCustomer['status'][] = ['new', 'contacted', 'negotiating', 'won'];
    setCustomers(prev => prev.map(c => {
      if (c.id !== id) return c;
      const nextIdx = (order.indexOf(c.status) + 1) % order.length;
      return { ...c, status: order[nextIdx] };
    }));
  };

  const filteredCustomers = customers.filter(c => {
    const term = searchQuery.toLowerCase().trim();
    if (!term) return true;
    return c.name.toLowerCase().includes(term) || c.notes.toLowerCase().includes(term) || c.phone.includes(term);
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Business Hub</h1>
          <p className="mt-1 text-sm text-slate-600">
            Keep track of workshop client leads and monitor daily Nigerian trade material prices.
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('crm')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap min-h-[38px] ${
              activeTab === 'crm' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users size={15} /> Client CRM
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('prices')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap min-h-[38px] ${
              activeTab === 'prices' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 size={15} /> Material Prices
          </button>
        </div>
      </div>

      {activeTab === 'crm' ? (
        <CRMView 
          customers={filteredCustomers} 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onCycleStatus={handleCycleStatus}
        />
      ) : (
        <PriceMonitorView prices={prices} />
      )}

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Workshop Client"
        subtitle="Log a prospective customer or commission request."
      >
        <form onSubmit={handleAddCustomer} className="space-y-4">
          <div>
            <label htmlFor="cust-name" className="block text-xs font-semibold text-slate-700 mb-1">Client or Business Name</label>
            <input
              id="cust-name"
              type="text"
              required
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              placeholder="e.g. Eko Boutique Ltd"
              className="w-full min-h-[44px] px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="cust-phone" className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
              <input
                id="cust-phone"
                type="tel"
                value={custPhone}
                onChange={(e) => setCustPhone(e.target.value)}
                placeholder="08012345678"
                className="w-full min-h-[44px] px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
            <div>
              <label htmlFor="cust-value" className="block text-xs font-semibold text-slate-700 mb-1">Estimated Value (NGN)</label>
              <input
                id="cust-value"
                type="number"
                value={custValue}
                onChange={(e) => setCustValue(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>
          <div>
            <label htmlFor="cust-email" className="block text-xs font-semibold text-slate-700 mb-1">Email (optional)</label>
            <input
              id="cust-email"
              type="email"
              value={custEmail}
              onChange={(e) => setCustEmail(e.target.value)}
              placeholder="client@company.ng"
              className="w-full min-h-[44px] px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div>
            <label htmlFor="cust-notes" className="block text-xs font-semibold text-slate-700 mb-1">Order Notes</label>
            <textarea
              id="cust-notes"
              rows={3}
              value={custNotes}
              onChange={(e) => setCustNotes(e.target.value)}
              placeholder="Scope, deadline, or measurements needed..."
              className="w-full p-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Client</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

const statusLabel = (status: CRMCustomer['status']) => {
  switch (status) {
    case 'won': return { text: 'Won', cls: 'text-emerald-700' };
    case 'lost': return { text: 'Closed', cls: 'text-rose-700' };
    case 'negotiating': return { text: 'Negotiating', cls: 'text-amber-700' };
    case 'contacted': return { text: 'Contacted', cls: 'text-sky-700' };
    default: return { text: 'New Lead', cls: 'text-slate-700' };
  }
};

const CRMView = ({ 
  customers, 
  searchQuery, 
  onSearchChange,
  onOpenAddModal,
  onCycleStatus
}: { 
  customers: CRMCustomer[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onOpenAddModal: () => void;
  onCycleStatus: (id: string) => void;
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50">
        <div className="relative flex-1 sm:max-w-xs">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-sky-500" 
            placeholder="Filter clients or notes..." 
          />
        </div>
        <Button size="sm" icon={<Plus size={15} />} onClick={onOpenAddModal}>
          Add Client
        </Button>
      </div>

      {customers.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-semibold text-slate-900">No clients match "{searchQuery}"</p>
          <p className="text-xs text-slate-500 mt-1">Clear your filter or add a new client to start tracking orders.</p>
        </div>
      ) : (
        <>
          {/* Mobile List */}
          <div className="md:hidden divide-y divide-slate-100">
            {customers.map((customer) => {
              const st = statusLabel(customer.status);
              return (
                <div key={customer.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{customer.name}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{customer.notes}</p>
                    </div>
                    <span className="font-mono text-sm font-bold text-slate-900 tabular-nums shrink-0">
                      ₦{customer.value.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-500">{customer.phone}</span>
                    <button
                      type="button"
                      onClick={() => onCycleStatus(customer.id)}
                      className={`font-semibold underline underline-offset-2 ${st.cls}`}
                    >
                      {st.text} (Advance)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Client</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Stage</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Deal Value</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Update</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {customers.map((customer) => {
                  const st = statusLabel(customer.status);
                  return (
                    <tr key={customer.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-6 py-3.5">
                        <div className="text-sm font-semibold text-slate-900">{customer.name}</div>
                        <div className="text-xs text-slate-500 max-w-xs truncate">{customer.notes}</div>
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap">
                        <div className="text-xs text-slate-600 space-y-0.5">
                          <div className="flex items-center gap-1.5"><Mail size={12} className="text-slate-400" /> {customer.email}</div>
                          <div className="flex items-center gap-1.5 font-mono tabular-nums"><Phone size={12} className="text-slate-400" /> {customer.phone}</div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap">
                        <span className={`text-xs font-semibold ${st.cls}`}>{st.text}</span>
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap text-right text-sm font-semibold font-mono tabular-nums text-slate-900">
                        ₦{customer.value.toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 whitespace-nowrap text-right text-xs font-semibold">
                        <button 
                          type="button"
                          onClick={() => onCycleStatus(customer.id)} 
                          className="text-sky-600 hover:text-sky-800"
                        >
                          Advance stage
                        </button>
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
  );
};

const PriceMonitorView = ({ prices }: { prices: MarketPrice[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {prices.map(price => {
        const diff = price.currentPrice - price.previousPrice;
        const pct = price.previousPrice > 0 ? Math.round((diff / price.previousPrice) * 100) : 0;

        return (
          <div key={price.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <p className="text-xs text-slate-500 capitalize mb-0.5">{price.category}</p>
                  <h3 className="text-base font-bold text-slate-900">{price.item}</h3>
                </div>
                {price.trend === 'up' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 font-mono tabular-nums">
                    <TrendingUp size={15} /> +{pct}%
                  </span>
                )}
                {price.trend === 'down' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 font-mono tabular-nums">
                    <TrendingDown size={15} /> {pct}%
                  </span>
                )}
                {price.trend === 'stable' && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Minus size={15} /> Stable
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-2.5 my-2">
                <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
                  ₦{price.currentPrice.toLocaleString()}
                </span>
                {price.previousPrice !== price.currentPrice && (
                  <span className="text-xs font-mono tabular-nums text-slate-400 line-through">
                    ₦{price.previousPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-400 pt-3 border-t border-slate-100 font-mono tabular-nums">
              Updated {price.lastUpdated}
            </p>
          </div>
        );
      })}
    </div>
  );
};
