import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  BarChart3,
  TrendingDown,
  Clock,
  CheckCircle2,
  Users,
  Award,
  Zap,
  ShieldCheck,
  Flame,
  PieChart,
} from 'lucide-react';

export const CanteenAnalytics: React.FC = () => {
  const { orders, stalls } = useApp();

  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === 'collected').length;

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="rounded-2xl bg-white p-8 sm:p-10 border border-[#EDEDED] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase mb-1">
              CJC Canteen Queue KPI Impact Tracker
            </p>
            <h1 className="text-3xl sm:text-4xl font-light text-[#1A1A1A] tracking-tight">
              Queue Reduction Analytics
            </h1>
            <p className="text-xs sm:text-sm text-[#777] mt-1.5 leading-relaxed">
              Measuring the impact of digital pre-ordering vs traditional 20-minute physical queues during recess.
            </p>
          </div>

          <div className="bg-[#F9F9F9] p-5 rounded-2xl border border-[#EDEDED] flex items-center gap-6 shrink-0">
            <div>
              <span className="text-[10px] text-[#A1A1A1] font-bold uppercase tracking-widest block">Target</span>
              <span className="font-light text-2xl text-[#1A1A1A]">&lt; 8.0m</span>
            </div>
            <div className="h-8 w-px bg-[#EDEDED]" />
            <div>
              <span className="text-[10px] text-[#A1A1A1] font-bold uppercase tracking-widest block">Current Avg</span>
              <span className="font-light text-2xl text-black">6.2m</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-2xl bg-white border border-[#EDEDED] shadow-sm space-y-2">
          <div className="flex items-center justify-between text-[#A1A1A1]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Peak Wait Time</span>
            <Clock className="w-4 h-4 text-black" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light text-[#1A1A1A]">6.2m</span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> -68%
            </span>
          </div>
          <p className="text-[11px] text-[#777]">Down from 19.5m physical queue baseline</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#EDEDED] shadow-sm space-y-2">
          <div className="flex items-center justify-between text-[#A1A1A1]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Student Satisfaction</span>
            <Award className="w-4 h-4 text-black" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light text-[#1A1A1A]">88.4%</span>
            <span className="text-xs font-bold text-emerald-600">+53.4%</span>
          </div>
          <p className="text-[11px] text-[#777]">Based on CJC recess feedback survey</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#EDEDED] shadow-sm space-y-2">
          <div className="flex items-center justify-between text-[#A1A1A1]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Digital Orders</span>
            <Users className="w-4 h-4 text-black" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light text-[#1A1A1A]">{totalOrders}</span>
            <span className="text-xs font-bold text-[#A1A1A1] uppercase tracking-wider">Active</span>
          </div>
          <p className="text-[11px] text-[#777]">{completedOrders} food collections completed</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#EDEDED] shadow-sm space-y-2">
          <div className="flex items-center justify-between text-[#A1A1A1]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Queue Bypass</span>
            <Zap className="w-4 h-4 text-black fill-black" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-light text-[#1A1A1A]">74.2%</span>
            <span className="text-xs font-bold text-emerald-600">Recess 1 & 2</span>
          </div>
          <p className="text-[11px] text-[#777]">Students bypass physical queuing</p>
        </div>
      </div>

      {/* Recess Slot Load Balancing Graph & Stall Capacity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Slot Throttling Visualizer */}
        <div className="lg:col-span-2 p-8 rounded-2xl bg-white border border-[#EDEDED] space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EDEDED] pb-4">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase">Load Balancing</p>
              <h3 className="font-medium text-lg text-[#1A1A1A]">Recess Time-Slot Throttling</h3>
            </div>
            <span className="text-[10px] font-bold text-black uppercase tracking-widest bg-[#F0F0F0] px-3 py-1 rounded-full border border-[#EDEDED]">
              Max 12 Orders / Slot
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {[
              { slot: '12:30 PM - 12:40 PM', time: '12:35 PM', count: 8, max: 12, label: 'Recess 1 Start' },
              { slot: '12:40 PM - 12:50 PM', time: '12:45 PM', count: 5, max: 12, label: 'Recess 1 Mid' },
              { slot: '12:50 PM - 1:00 PM', time: '12:55 PM', count: 3, max: 12, label: 'Recess 1 End' },
              { slot: '1:00 PM - 1:10 PM', time: '1:05 PM', count: 10, max: 12, label: 'Recess 2 Peak' },
              { slot: '1:10 PM - 1:20 PM', time: '1:15 PM', count: 4, max: 12, label: 'Recess 2 Mid' },
            ].map((s) => {
              const pct = Math.round((s.count / s.max) * 100);
              let barColor = 'bg-black';
              if (pct > 75) barColor = 'bg-neutral-800';

              return (
                <div key={s.slot} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-[#1A1A1A]">
                      {s.time} <span className="font-normal text-[#A1A1A1]">({s.label})</span>
                    </span>
                    <span className="font-mono text-[#777]">
                      {s.count} / {s.max} booked ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-[#F5F5F5] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stall Throughput Breakdown */}
        <div className="p-8 rounded-2xl bg-white border border-[#EDEDED] space-y-6 shadow-sm">
          <div className="border-b border-[#EDEDED] pb-4">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#A1A1A1] uppercase">Stall Throughput</p>
            <h3 className="font-medium text-lg text-[#1A1A1A]">Current Queue Load</h3>
          </div>

          <div className="space-y-3">
            {stalls.map((stall) => (
              <div key={stall.id} className="p-3.5 rounded-xl bg-[#F9F9F9] border border-[#EDEDED] flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-medium text-[#1A1A1A] line-clamp-1">{stall.name}</h4>
                  <span className="text-[10px] text-[#A1A1A1]">{stall.stallNumber} • {stall.rating}⭐</span>
                </div>

                <div className="text-right">
                  <span className="font-mono font-bold text-black block">
                    {stall.currentQueueCount} in line
                  </span>
                  <span className="text-[10px] text-[#777] font-semibold">
                    ~{stall.basePrepTimeMins + stall.surgeDelayMins}m prep
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
