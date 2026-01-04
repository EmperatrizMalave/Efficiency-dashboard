import React from 'react';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import data from './metricsData.json'; // Importamos el JSON
import './EfficiencyDashboard.css';

const EfficiencyDashboard = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div className="dashboard-wrapper" ref={ref}>
      <h2 className="dashboard-title">Efficiency Analytics Dashboard</h2>
      <div className="metrics-grid">
        <div className="metric-card">
          <span className="count-number">
            {inView ? <CountUp end={data.summary.hoursSaved} duration={2.5} suffix="+" /> : "0"}
          </span>
          <p>{data.summary.hoursLabel}</p>
        </div>
        <div className="metric-card highlight">
          <span className="count-number">
            {inView ? <CountUp end={data.summary.xmlCount} duration={2.5} separator="," /> : "0"}
          </span>
          <p>{data.summary.xmlLabel}</p>
        </div>
      </div>
      {/* Gráfico */}
      <div className="chart-section">
        <h3>Optimización Mensual (Minutos)</h3>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <BarChart data={data.monthlyStats}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="ahorro" radius={[10, 10, 0, 0]}>
                {data.monthlyStats.map((entry, index) => (
                  <Cell key={index} fill={index === 3 ? '#2563eb' : '#cbd5e1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
export default EfficiencyDashboard;