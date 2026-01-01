
import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { LogEntry } from '../types';

interface DashboardProps {
  logs: LogEntry[];
}

const Dashboard: React.FC<DashboardProps> = ({ logs }) => {
  const stats = useMemo(() => {
    const userMap: Record<string, number> = {};
    const itemMap: Record<string, number> = {};
    let reserveCount = 0;
    let publicCount = 0;

    logs.forEach(log => {
      userMap[log.user] = (userMap[log.user] || 0) + 1;
      itemMap[log.itemName] = (itemMap[log.itemName] || 0) + Math.abs(log.quantity);
      if (log.isReserve) reserveCount++;
      else publicCount++;
    });

    const topUsers = Object.entries(userMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topItems = Object.entries(itemMap)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    const stockData = [
      { name: 'Reserve', value: reserveCount },
      { name: 'Public', value: publicCount }
    ];

    return { topUsers, topItems, stockData };
  }, [logs]);

  const COLORS = ['#4ade80', '#60a5fa', '#f87171', '#fbbf24', '#a78bfa'];

  if (logs.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-[#151515] p-6 rounded-lg border border-[#333]">
        <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-widest">Top Contributors</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.topUsers}>
              <XAxis dataKey="name" stroke="#666" fontSize={10} />
              <YAxis stroke="#666" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                itemStyle={{ color: '#4ade80' }}
              />
              <Bar dataKey="count" fill="#4ade80" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#151515] p-6 rounded-lg border border-[#333]">
        <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-widest">Most Distributed Items</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.topItems} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#666" fontSize={10} width={80} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
                itemStyle={{ color: '#60a5fa' }}
              />
              <Bar dataKey="total" fill="#60a5fa" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#151515] p-6 rounded-lg border border-[#333]">
        <h3 className="text-sm font-bold text-gray-400 uppercase mb-4 tracking-widest">Stock Allocation</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats.stockData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {stats.stockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
