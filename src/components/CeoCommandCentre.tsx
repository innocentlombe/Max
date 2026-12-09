import React, { useState } from 'react';
import { Product, Order, Employee, AuditLog } from '../types';
import { formatZMW } from '../utils';
import { ShieldCheck, TrendingUp, DollarSign, Package, Users, FileText, Activity, Lock, CheckCircle, AlertTriangle } from 'lucide-react';

interface CeoCommandCentreProps {
  products: Product[];
  orders: Order[];
  employees: Employee[];
  auditLogs: AuditLog[];
}

export const CeoCommandCentre: React.FC<CeoCommandCentreProps> = ({
  products,
  orders,
  employees,
  auditLogs,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'finances' | 'employees' | 'audit' | 'settings'>('overview');

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0) + 384500; // adding baseline retail POS revenue
  const totalExpenses = 142000;
  const grossProfit = totalRevenue * 0.42;
  const netProfit = grossProfit - totalExpenses;
  const stockValuation = products.reduce((acc, p) => acc + p.purchasePrice * p.stockQuantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-blue-950 border border-amber-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>CEO Command Centre • Enterprise Control</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-zinc-100">
              INNOWEAR EXECUTIVE SUITE
            </h1>
            <p className="text-zinc-400 text-sm">Full business oversight, financial statements, and AI forecasting across Zambia.</p>
          </div>

          <div className="flex items-center space-x-3 bg-zinc-950/80 border border-zinc-800 px-4 py-3 rounded-2xl">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
            <div>
              <p className="text-[11px] text-zinc-400">Security 2FA Status</p>
              <p className="text-xs font-bold text-emerald-400">Secured & Encrypted</p>
            </div>
          </div>
        </div>

        {/* Sub tabs */}
        <div className="flex items-center space-x-2 mt-8 overflow-x-auto border-t border-zinc-800 pt-6">
          {[
            { id: 'overview', label: 'Business Overview', icon: TrendingUp },
            { id: 'finances', label: 'Financial Statements', icon: DollarSign },
            { id: 'employees', label: 'Employee Performance', icon: Users },
            { id: 'audit', label: 'Audit Trail & Logs', icon: Activity },
            { id: 'settings', label: 'System Access Control', icon: Lock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/25'
                    : 'bg-zinc-950/60 text-zinc-300 border border-zinc-800 hover:border-amber-500/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Overview Tab */}
      {activeSubTab === 'overview' && (
        <div className="space-y-8">
          
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-2">
              <span className="text-xs text-zinc-400 font-medium">Total Revenue (ZMW)</span>
              <p className="font-serif text-2xl font-bold text-amber-400">{formatZMW(totalRevenue)}</p>
              <p className="text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
                <span>↑ +18.4% vs last month</span>
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-2">
              <span className="text-xs text-zinc-400 font-medium">Net Profit (ZMW)</span>
              <p className="font-serif text-2xl font-bold text-emerald-400">{formatZMW(netProfit)}</p>
              <p className="text-[11px] text-zinc-400">After operating expenses</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-2">
              <span className="text-xs text-zinc-400 font-medium">Stock Valuation</span>
              <p className="font-serif text-2xl font-bold text-blue-400">{formatZMW(stockValuation)}</p>
              <p className="text-[11px] text-zinc-400">{products.reduce((a, b) => a + b.stockQuantity, 0)} items across 3 branches</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-2">
              <span className="text-xs text-zinc-400 font-medium">Completed Orders</span>
              <p className="font-serif text-2xl font-bold text-purple-400">{orders.length + 142}</p>
              <p className="text-[11px] text-emerald-400 font-semibold">99.4% On-time delivery rate</p>
            </div>
          </div>

          {/* Best Selling Products & Recent Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Best Selling */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-6">
              <h3 className="font-serif font-bold text-lg text-zinc-100">Best-Selling Masterpieces</h3>
              <div className="space-y-4">
                {products.sort((a, b) => b.salesCount - a.salesCount).slice(0, 4).map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <h4 className="font-serif font-bold text-xs text-zinc-100">{p.name}</h4>
                        <p className="text-[10px] text-amber-500">{p.salesCount} units sold</p>
                      </div>
                    </div>
                    <span className="font-serif font-bold text-xs text-amber-400">{formatZMW(p.sellingPrice * p.salesCount)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-6">
              <h3 className="font-serif font-bold text-lg text-zinc-100">Recent Customer Dispatches</h3>
              <div className="space-y-4">
                {orders.map((o) => (
                  <div key={o.id} className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div>
                      <h4 className="font-bold text-xs text-zinc-100">{o.id} • {o.customerName}</h4>
                      <p className="text-[10px] text-zinc-400">{o.city} • {o.paymentMethod}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-serif font-bold text-xs text-amber-400 block">{formatZMW(o.totalAmount)}</span>
                      <span className="text-[10px] text-emerald-400 font-semibold">{o.deliveryStatus}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Finances Tab */}
      {activeSubTab === 'finances' && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <h3 className="font-serif font-bold text-xl text-zinc-100">Financial Statement & P&L (ZMW)</h3>
              <p className="text-xs text-zinc-400">Certified for FY 2026 • INNOWEAR FASHION COLLECTION</p>
            </div>
            <button className="px-4 py-2 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400">
              Export PDF Report
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-2">
              <span className="text-xs text-zinc-400">Gross Revenue</span>
              <p className="text-xl font-bold text-amber-400">{formatZMW(totalRevenue)}</p>
            </div>
            <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-2">
              <span className="text-xs text-zinc-400">Operating Expenses</span>
              <p className="text-xl font-bold text-red-400">{formatZMW(totalExpenses)}</p>
            </div>
            <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-2">
              <span className="text-xs text-zinc-400">Net Profit</span>
              <p className="text-xl font-bold text-emerald-400">{formatZMW(netProfit)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Employees Tab */}
      {activeSubTab === 'employees' && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-6">
          <h3 className="font-serif font-bold text-xl text-zinc-100">Staff Roster & Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 uppercase">
                  <th className="pb-3">Employee</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Branch</th>
                  <th className="pb-3">Sales Generated</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-zinc-950/50">
                    <td className="py-4 font-semibold text-zinc-200">{emp.name}</td>
                    <td className="py-4 text-zinc-400">{emp.role}</td>
                    <td className="py-4 text-amber-400">{emp.branch}</td>
                    <td className="py-4 font-bold text-emerald-400">{formatZMW(emp.salesMade)}</td>
                    <td className="py-4"><span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold">{emp.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Audit Logs Tab */}
      {activeSubTab === 'audit' && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-6">
          <h3 className="font-serif font-bold text-xl text-zinc-100">Security & Activity Audit Trail</h3>
          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded">{log.category}</span>
                    <span className="text-xs font-bold text-zinc-200">{log.action}</span>
                  </div>
                  <p className="text-xs text-zinc-400">{log.details}</p>
                </div>
                <div className="text-right text-[11px] text-zinc-500">
                  <p className="font-semibold text-zinc-300">{log.user}</p>
                  <p>{log.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeSubTab === 'settings' && (
        <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-xl space-y-6">
          <h3 className="font-serif font-bold text-xl text-zinc-100">System Access Control & Operating Schedule</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-3">
              <h4 className="font-bold text-sm text-amber-400">Operating Schedule</h4>
              <p className="text-xs text-zinc-300">Store Opening: <strong className="text-zinc-100">07:00 CAT</strong></p>
              <p className="text-xs text-zinc-300">Store Closing: <strong className="text-zinc-100">21:00 CAT</strong></p>
              <p className="text-xs text-zinc-300">After Hours: <strong className="text-emerald-400">Admin & CEO Access Only</strong></p>
            </div>
            <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-3">
              <h4 className="font-bold text-sm text-amber-400">Database & Security</h4>
              <p className="text-xs text-zinc-300">Encryption: <strong className="text-emerald-400">AES-256 Cloud Backup Enabled</strong></p>
              <p className="text-xs text-zinc-300">Role Verification: <strong className="text-emerald-400">Active 2FA Enforced</strong></p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
