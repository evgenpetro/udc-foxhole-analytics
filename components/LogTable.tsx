
import React from 'react';
import { LogEntry } from '../types';

interface LogTableProps {
  logs: LogEntry[];
}

const LogTable: React.FC<LogTableProps> = ({ logs }) => {
  if (logs.length === 0) return null;

  return (
    <div className="bg-[#151515] rounded-lg border border-[#333] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1a1a1a] text-gray-400 font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Timestamp</th>
              <th className="px-6 py-4">Operator</th>
              <th className="px-6 py-4">Quantity</th>
              <th className="px-6 py-4">Item</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#333]">
            {logs.map((log, idx) => (
              <tr key={idx} className="hover:bg-[#1c1c1c] transition-colors">
                <td className="px-6 py-4 mono text-gray-400">{log.timestamp}</td>
                <td className="px-6 py-4 font-semibold text-blue-400">{log.user}</td>
                <td className={`px-6 py-4 font-bold ${log.quantity < 0 ? 'text-red-400' : 'text-green-400'}`}>
                  {log.quantity > 0 ? `+${log.quantity}` : log.quantity}x
                </td>
                <td className="px-6 py-4">
                  <span className="text-gray-200">{log.itemName}</span>
                  <span className="block text-xs text-gray-500">{log.category} ({log.unit})</span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded bg-[#222] text-xs text-gray-300">
                    {log.operationType}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    log.isReserve 
                    ? 'bg-amber-900/30 text-amber-500 border border-amber-900' 
                    : 'bg-indigo-900/30 text-indigo-400 border border-indigo-900'
                  }`}>
                    {log.isReserve ? 'RESERVE' : 'PUBLIC'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;
