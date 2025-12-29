// Telecom Brand Colors - Red and White Theme
const PRIMARY_RED = '#DC143C';
const DARK_RED = '#8B0000';
const OOREDOO_GREEN = '#00A859';
const MOBLIS_RED = '#FF6B6B';
const DJEZZY_YELLOW = '#FFD93D';

const COLORS = [PRIMARY_RED, MOBLIS_RED, DJEZZY_YELLOW, OOREDOO_GREEN, DARK_RED];

/**
 * Transforms raw API data into Chart.js format with red and white theme
 */
export const transformData = (rawData, chartType, label) => {
  if (!rawData) return { labels: [], datasets: [] };

  const labels = rawData.periods || rawData.labels || ['Q1', 'Q2', 'Q3', 'Q4', 'Q5'];
  const dataValues = rawData.values || rawData.data || [65, 59, 80, 81, 56];
  
  if (chartType === 'Pie') {
    return {
      labels: labels,
      datasets: [{
        label: label,
        data: dataValues,
        backgroundColor: COLORS.slice(0, Math.min(dataValues.length, COLORS.length)),
        borderColor: '#fff',
        borderWidth: 2,
      }],
    };
  } 
  
  // Bar and Line Charts
  return {
    labels: labels,
    datasets: [{
      label: label,
      data: dataValues,
      backgroundColor: chartType === 'Bar' ? PRIMARY_RED : 'rgba(220, 20, 60, 0.1)',
      borderColor: PRIMARY_RED,
      borderWidth: chartType === 'Bar' ? 0 : 3,
      tension: 0.4,
      fill: chartType === 'Line' ? true : false,
      pointBackgroundColor: PRIMARY_RED,
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
    }],
  };
};
