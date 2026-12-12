'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

interface RevenuePoint {
  day: string;
  revenue: number;
  orders: number;
}

interface SkinTypeSlice {
  name: string;
  value: number;
  color: string;
}

interface AdminChartsProps {
  revenueChartData: RevenuePoint[];
  skinTypeDistData: SkinTypeSlice[];
}

export default function AdminCharts({
  revenueChartData,
  skinTypeDistData,
}: AdminChartsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Revenue Trend Area Chart (7 Cols) */}
      <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-extra border border-primary/15 shadow-subtle space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-poppins font-bold text-charcoal text-sm sm:text-base">
              7-Day Revenue Trend
            </h3>
            <p className="text-xs text-charcoal-light font-inter">
              Daily sales from custom formulations
            </p>
          </div>
          <span className="text-xs font-poppins font-bold text-status-success bg-status-success/10 px-2.5 py-1 rounded-full">
            +18.4% WoW
          </span>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5D7B6F" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#5D7B6F" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#8C9797" fontSize={11} />
              <YAxis stroke="#8C9797" fontSize={11} tickFormatter={(v) => `₹${v}`} />
              <Tooltip
                formatter={(value) => [`₹${value}`, 'Revenue']}
                contentStyle={{
                  backgroundColor: '#2B3B3B',
                  borderRadius: '10px',
                  color: '#F9F7F2',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#5D7B6F"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorRev)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skin Profile Distribution Donut Chart (5 Cols) */}
      <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-extra border border-primary/15 shadow-subtle space-y-4">
        <div>
          <h3 className="font-poppins font-bold text-charcoal text-sm sm:text-base">
            Skin Profile Distribution
          </h3>
          <p className="text-xs text-charcoal-light font-inter">
            Formulation requests by skin category
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={skinTypeDistData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
              >
                {skinTypeDistData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => [`${val}%`, 'Share']}
                contentStyle={{
                  backgroundColor: '#2B3B3B',
                  borderRadius: '10px',
                  color: '#F9F7F2',
                  fontSize: '12px',
                }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
