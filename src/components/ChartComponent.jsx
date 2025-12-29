import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ChartComponent = ({ chartType, data, title, yAxisLabel = '' }) => {
  if (!data || !data.labels || !data.datasets) {
    return <div>No data available</div>;
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 14,
          weight: 'bold',
        },
      },
    },
    scales: chartType !== 'Pie' && chartType !== 'Doughnut' ? {
      y: {
        title: {
          display: !!yAxisLabel,
          text: yAxisLabel,
          font: {
            size: 12,
            weight: 'bold',
          },
        },
        ticks: {
          callback: function(value) {
            return value.toLocaleString();
          }
        }
      }
    } : undefined
  };

  switch (chartType) {
    case 'Bar':
      return <Bar data={data} options={options} />;
    case 'Line':
      return <Line data={data} options={options} />;
    case 'Area':
      // Area chart is a Line chart with fill enabled
      const areaData = {
        ...data,
        datasets: data.datasets.map(dataset => ({
          ...dataset,
          fill: true,
          backgroundColor: dataset.backgroundColor || 'rgba(220, 20, 60, 0.1)',
          tension: 0.4,
        }))
      };
      return <Line data={areaData} options={options} />;
    case 'Doughnut':
      return <Doughnut data={data} options={options} />;
    case 'Pie':
      return <Pie data={data} options={options} />;
    default:
      return <div>Unknown chart type: {chartType}</div>;
  }
};

export default ChartComponent;
