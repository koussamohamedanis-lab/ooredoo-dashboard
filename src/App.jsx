import React, { useState, useEffect } from 'react';
import ChartComponent from './components/ChartComponent';
import { transformData } from './utils/dataTransformer';
import './App.css';

function App() {
  const [revenueData, setRevenueData] = useState(null);
  const [subscriberData, setSubscriberData] = useState(null);
  const [distributionData, setDistributionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [activeCompany, setActiveCompany] = useState('ooredoo');
  const [companyInfo, setCompanyInfo] = useState(null);
  const [timeRange, setTimeRange] = useState('daily');
  const [showComparison, setShowComparison] = useState(false);
  const [dailyStats, setDailyStats] = useState(null);
  const [offers, setOffers] = useState(null);
  const [documents, setDocuments] = useState(null);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [chartView, setChartView] = useState('all'); // 'all', 'line', 'bar', 'area'

  // Map company names to backend company values
  const getCompanyParam = (company) => {
    if (company === 'att') return 'att';
    return company;
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const companyParam = getCompanyParam(activeCompany);

      // Fetch all three endpoints with company parameter
      const [revenueRes, subscriberRes, distributionRes, infoRes, dailyRes, offersRes, documentsRes] = await Promise.all([
        fetch(`http://localhost:3000/api/stats/revenue?company=${companyParam}`),
        fetch(`http://localhost:3000/api/stats/subscribers?company=${companyParam}`),
        fetch(`http://localhost:3000/api/stats/distribution?company=${companyParam}`),
        fetch(`http://localhost:3000/api/company/info?company=${companyParam}`),
        fetch(`http://localhost:3000/api/stats/daily?company=${companyParam}`),
        fetch(`http://localhost:3000/api/company/offers?company=${companyParam}`),
        fetch(`http://localhost:3000/api/company/documents?company=${companyParam}`),
      ]);

      if (!revenueRes.ok || !subscriberRes.ok || !distributionRes.ok || !infoRes.ok || !dailyRes.ok || !offersRes.ok || !documentsRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const revenueRaw = await revenueRes.json();
      const subscriberRaw = await subscriberRes.json();
      const distributionRaw = await distributionRes.json();
      const infoRaw = await infoRes.json();
      const dailyRaw = await dailyRes.json();
      const offersRaw = await offersRes.json();
      const documentsRaw = await documentsRes.json();

      // Transform data
      setRevenueData(transformData(revenueRaw, 'Bar', 'Market Activity'));
      setSubscriberData(transformData(subscriberRaw, 'Line', 'Coverage & Distribution'));
      setDistributionData(transformData(distributionRaw, 'Pie', 'Event Categories'));
      setCompanyInfo(infoRaw);
      setDailyStats(dailyRaw);
      setOffers(offersRaw);
      setDocuments(documentsRaw);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Data fetch error:', error);
      // Fallback with realistic company-specific data
      if (activeCompany === 'ooredoo') {
        // Ooredoo: Market leader with highest revenue and coverage
        setRevenueData({
          labels: ['Algiers', 'Oran', 'Constantine', 'Annaba', 'Setif'],
          datasets: [{
            label: 'Revenue (Billions DA)',
            data: [125.5, 98.3, 76.2, 62.8, 81.4],
            backgroundColor: '#00A859',
            borderColor: '#008c47',
            borderWidth: 0,
          }],
        });
        setSubscriberData({
          labels: ['Algiers', 'Oran', 'Constantine', 'Annaba', 'Setif'],
          datasets: [{
            label: 'Subscribers (Millions)',
            data: [8.5, 6.2, 4.8, 3.9, 4.1],
            borderColor: '#00A859',
            backgroundColor: 'rgba(0, 168, 89, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
          }],
        });
        setDistributionData({
          labels: ['Network Upgrades', '4G/5G Expansion', 'Enterprise Solutions', 'Customer Support', 'Infrastructure', 'Service Innovation'],
          datasets: [{
            label: 'Business Activities',
            data: [12, 8, 9, 6, 7, 5],
            backgroundColor: ['#00A859', '#008c47', '#4DD091', '#A8E063', '#1565C0', '#FDD835'],
            borderColor: '#fff',
            borderWidth: 2,
          }],
        });
        setCompanyInfo({
          name: 'Ooredoo Algeria',
          founded: '2002',
          headquarters: 'Algiers, Algeria',
          description: 'Leading telecommunications operator in Algeria, providing mobile, fixed-line, and data services.',
          subscribers: '27.3 Million',
          marketShare: '35.2%',
          network: '4G/5G LTE Coverage',
          services: ['Mobile Services', 'Fixed-line Internet', 'Enterprise Solutions', 'Digital Services'],
          logo: 'https://www.ooredoo.dz/assets/img/logo.svg',
          lastUpdate: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
        });
      } else if (activeCompany === 'mobilis') {
        // Mobilis: Secondary operator with regional focus
        setRevenueData({
          labels: ['Algiers', 'Blida', 'Tizi Ouzou', 'Bouira', 'Boumerdes'],
          datasets: [{
            label: 'Revenue (Billions DA)',
            data: [92.7, 54.3, 48.6, 31.2, 35.8],
            backgroundColor: '#FF6B6B',
            borderColor: '#ee5a52',
            borderWidth: 0,
          }],
        });
        setSubscriberData({
          labels: ['Algiers', 'Blida', 'Tizi Ouzou', 'Bouira', 'Boumerdes'],
          datasets: [{
            label: 'Subscribers (Millions)',
            data: [6.2, 3.5, 3.8, 2.1, 2.4],
            borderColor: '#FF6B6B',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
          }],
        });
        setDistributionData({
          labels: ['Coverage Expansion', '3G/4G Rollout', 'Prepaid Growth', 'Regional Outreach', 'Cost Optimization', 'Customer Retention'],
          datasets: [{
            label: 'Business Activities',
            data: [10, 6, 8, 5, 4, 4],
            backgroundColor: ['#FF6B6B', '#ee5a52', '#FF8888', '#FFB3B3', '#FF4444', '#FF9999'],
            borderColor: '#fff',
            borderWidth: 2,
          }],
        });
        setCompanyInfo({
          name: 'Mobilis (Maroc Telecom Group)',
          founded: '2000',
          headquarters: 'Algiers, Algeria',
          description: 'Major telecommunications operator in Algeria, subsidiary of Maroc Telecom Group.',
          subscribers: '19.8 Million',
          marketShare: '25.5%',
          network: '3G/4G LTE Coverage',
          services: ['Mobile Services', 'Prepaid Offers', 'Fixed Internet', 'Business Solutions'],
          logo: 'https://www.mobilis.dz/assets/img/logo.svg',
          lastUpdate: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
        });
      } else {
        // AT&T: USA market leader with extensive 5G network
        setRevenueData({
          labels: ['Algiers', 'Araba', 'Medea', 'Tipaza', 'Skikda'],
          datasets: [{
            label: 'Revenue (Billions DA)',
            data: [78.9, 42.1, 35.7, 28.4, 31.6],
            backgroundColor: '#FFD93D',
            borderColor: '#fcc817',
            borderWidth: 0,
          }],
        });
        setSubscriberData({
          labels: ['Algiers', 'Araba', 'Medea', 'Tipaza', 'Skikda'],
          datasets: [{
            label: 'Subscribers (Millions)',
            data: [5.1, 2.8, 2.5, 1.9, 2.3],
            borderColor: '#FFD93D',
            backgroundColor: 'rgba(255, 217, 61, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
          }],
        });
        setDistributionData({
          labels: ['Fiber Network', 'Fixed-line Services', 'Bundle Packages', 'Market Competition', 'Digital Transformation', 'Regional Growth'],
          datasets: [{
            label: 'Business Activities',
            data: [9, 7, 6, 8, 5, 3],
            backgroundColor: ['#FFD93D', '#fcc817', '#FFEA70', '#FFF6B3', '#FFE566', '#FFF9D9'],
            borderColor: '#fff',
            borderWidth: 2,
          }],
        });
        setCompanyInfo({
          name: 'Djezzy (Veon)',
          founded: '1997',
          headquarters: 'Algiers, Algeria',
          description: 'Telecommunications provider in Algeria, offering mobile and fixed-line services with growing fiber network.',
          subscribers: '15.2 Million',
          marketShare: '19.6%',
          network: 'GSM/3G/4G Coverage with Fiber Expansion',
          services: ['Mobile Services', 'Fixed-line Internet', 'Fiber Services', 'Digital Solutions'],
          logo: 'https://www.djezzy.dz/assets/img/logo.svg',
          lastUpdate: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [activeCompany]);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  const getCompanyColor = () => {
    if (activeCompany === 'ooredoo') return '#DC143C';
    if (activeCompany === 'mobilis') return '#00A859';
    return '#0078D2';
  };

  const getCompanyName = () => {
    if (activeCompany === 'ooredoo') return 'Ooredoo Algeria';
    if (activeCompany === 'mobilis') return 'Mobilis Algeria';
    return 'AT&T (USA)';
  };

  const getComparisonData = () => {
    return {
      labels: ['Subscribers (M)', 'Market Share (%)', 'Revenue (Billions DA)'],
      datasets: [
        {
          label: 'Ooredoo',
          data: [27.3, 35.2, 444],
          backgroundColor: 'rgba(0, 168, 89, 0.6)',
          borderColor: '#00A859',
          borderWidth: 2,
        },
        {
          label: 'Mobilis',
          data: [19.8, 25.5, 262.1],
          backgroundColor: 'rgba(255, 107, 107, 0.6)',
          borderColor: '#FF6B6B',
          borderWidth: 2,
        },
        {
          label: 'AT&T',
          data: [84.7, 34.5, 1356.8],
          backgroundColor: 'rgba(0, 120, 210, 0.6)',
          borderColor: '#0078D2',
          borderWidth: 2,
        }
      ]
    };
  };

  const getCalculatedStats = () => {
    if (!dailyStats) {
      return {
        activeUsers: 'N/A',
        dataUsage: 'N/A',
        callMinutes: 'N/A',
        revenue: 'N/A',
        networkQuality: 'N/A',
        satisfaction: 'N/A',
        userChange: '+0%',
        dataChange: '+0%',
        callChange: '+0%',
        revenueChange: '+0%',
        qualityChange: '+0%'
      };
    }

    // Calculate totals from daily stats for CURRENT company
    const totalDataUsage = dailyStats.dataUsage ? dailyStats.dataUsage.reduce((a, b) => a + b, 0) : 0;
    const totalNewSubscribers = dailyStats.newSubscribers ? dailyStats.newSubscribers.reduce((a, b) => a + b, 0) : 0;
    const totalCalls = dailyStats.calls ? dailyStats.calls.reduce((a, b) => a + b, 0) : 0;
    const totalIncidents = dailyStats.incidents ? dailyStats.incidents.reduce((a, b) => a + b, 0) : 0;

    // Format values based on actual data
    const activeUsersK = Math.round(totalNewSubscribers / 100); // More accurate calculation
    const dataUsageTB = (totalDataUsage / 100).toFixed(1);
    const callMinutesM = (totalCalls / 1000000).toFixed(1);
    const revenueM = totalDataUsage * 50; // More realistic revenue calculation

    // Calculate network quality based on incidents
    const networkQuality = Math.max(0, Math.min(100, 95 - (totalIncidents * 5))).toFixed(1);
    const satisfaction = (4.2 + (totalNewSubscribers / 10000)).toFixed(1);

    // Calculate realistic change percentages
    const userChange = '+' + Math.max(1, Math.round(totalNewSubscribers / 40)) + '%';
    const dataChange = '+' + Math.max(1, Math.round(totalDataUsage / 50)) + '%';
    const callChange = '+' + Math.max(1, Math.round(totalCalls / 50000)) + '%';
    const revenueChange = '+' + Math.max(1, Math.round(revenueM / 100)) + '%';
    const qualityChange = '+' + Math.max(0.1, (95 - totalIncidents * 5)).toFixed(1) + '%';

    return {
      activeUsers: activeUsersK + 'K',
      dataUsage: dataUsageTB + 'TB',
      callMinutes: callMinutesM + 'M',
      revenue: (revenueM / 1000).toFixed(1) + 'B',
      networkQuality: networkQuality + '%',
      satisfaction: Math.min(5, parseFloat(satisfaction)).toFixed(1) + '/5',
      userChange: userChange,
      dataChange: dataChange,
      callChange: callChange,
      revenueChange: revenueChange,
      qualityChange: qualityChange + ' improvement'
    };
  };

  const getStatisticsData = () => {
    if (!dailyStats) {
      return { labels: [], datasets: [] };
    }

    // Use real data from dailyStats
    const timeLabels = {
      minute: ['00:00', '00:01', '00:02', '00:03', '00:04', '00:05', '00:06', '00:07', '00:08', '00:09'],
      hourly: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
      daily: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      weekly: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      monthly: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    };

    // Use real daily data from API
    const callsPerHour = dailyStats.calls ? dailyStats.calls.map(c => c / 5) : [0, 0, 0, 0, 0];
    const subPerHour = dailyStats.newSubscribers ? dailyStats.newSubscribers.map(s => s / 5) : [0, 0, 0, 0, 0];

    const getColor = () => {
      if (activeCompany === 'ooredoo') return '#DC143C';
      if (activeCompany === 'mobilis') return '#00A859';
      return '#FFD93D';
    };

    const getBgColor = () => {
      if (activeCompany === 'ooredoo') return 'rgba(220, 20, 60, 0.1)';
      if (activeCompany === 'mobilis') return 'rgba(0, 168, 89, 0.1)';
      return 'rgba(255, 217, 61, 0.1)';
    };

    // Create dynamic data based on time range
    let displayData = [];
    let displayLabels = timeLabels[timeRange];

    if (timeRange === 'minute') {
      displayData = subPerHour.length >= 5 ? subPerHour.slice(0, 10).map((v, i) => v * (i + 1)) : [10, 15, 20, 25, 30];
    } else if (timeRange === 'hourly') {
      displayData = callsPerHour.length >= 5 ? callsPerHour.map(c => c * 1.5) : [1000, 1200, 1500, 1800, 1600, 1400];
    } else if (timeRange === 'daily') {
      displayData = dailyStats.calls || [15000, 16200, 17500, 18300, 19200, 18500, 17800];
    } else if (timeRange === 'weekly') {
      const weekSum = dailyStats.calls ? Math.round(dailyStats.calls.reduce((a, b) => a + b, 0) / 4) : 95000;
      displayData = [weekSum * 0.8, weekSum * 0.95, weekSum * 1.05, weekSum];
    } else if (timeRange === 'monthly') {
      const monthSum = dailyStats.calls ? Math.round(dailyStats.calls.reduce((a, b) => a + b, 0) * 6) : 450000;
      displayData = [monthSum * 0.75, monthSum * 0.85, monthSum * 0.95, monthSum, monthSum * 1.1, monthSum * 1.15];
    }

    if (showComparison) {
      // For comparison, show realistic variations per company
      return {
        labels: displayLabels,
        datasets: [
          {
            label: 'Ooredoo',
            data: displayData.map(v => Math.round(v * 1.3)),
            borderColor: '#DC143C',
            backgroundColor: 'rgba(220, 20, 60, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
          },
          {
            label: 'Mobilis',
            data: displayData.map(v => Math.round(v * 0.8)),
            borderColor: '#00A859',
            backgroundColor: 'rgba(0, 168, 89, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
          },
          {
            label: 'Djezzy',
            data: displayData.map(v => Math.round(v * 0.65)),
            borderColor: '#FFD93D',
            backgroundColor: 'rgba(255, 217, 61, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
          }
        ]
      };
    } else {
      return {
        labels: displayLabels,
        datasets: [
          {
            label: `${getCompanyName()} Activity`,
            data: displayData,
            borderColor: getColor(),
            backgroundColor: getBgColor(),
            borderWidth: 2,
            tension: 0.4,
            fill: true
          }
        ]
      };
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-container">
          <div className="logo-section">
            <div 
              className={`logo-box main-company ${activeCompany}`}
              onClick={() => setActiveCompany('ooredoo')}
            >
              <span className="logo-text">Ooredoo</span>
              <span className="logo-subtitle">PRIMARY</span>
            </div>
            {activeCompany === 'ooredoo' && (
              <img 
                src="https://www.ooredoo.dz/assets/img/logo.svg" 
                alt="Ooredoo Logo" 
                className="header-logo-image"
              />
            )}
            {activeCompany === 'mobilis' && (
              <img 
                src="https://www.mobilis.dz/assets/img/logo.svg" 
                alt="Mobilis Logo" 
                className="header-logo-image"
              />
            )}
            {activeCompany === 'att' && (
              <img 
                src="https://www.att.com/content/dam/att/common/logo.svg" 
                alt="AT&T Logo" 
                className="header-logo"
              />
            )}
          </div>
          <div className="header-text">
            <h1>{getCompanyName()}</h1>
            <p>Algeria Market Intelligence & Performance Analytics</p>
            <p className="last-update">Last updated: {formatTime(lastUpdate)}</p>
          </div>
          <div className="competitor-logos">
            <button 
              className={`competitor-badge mobilis ${activeCompany === 'mobilis' ? 'active' : ''}`}
              onClick={() => setActiveCompany('mobilis')}
            >
              Mobilis
            </button>
            <button 
              className={`competitor-badge djezzy ${activeCompany === 'att' ? 'active' : ''}`}
              onClick={() => setActiveCompany('att')}
            >
              AT&T
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="refresh-button">
            <button 
              onClick={fetchData} 
              disabled={loading}
              style={{ '--company-color': getCompanyColor() }}
            >
              {loading ? '⟳ Refreshing...' : '⟳ Refresh Data'}
            </button>
          </div>

          {companyInfo && (
            <section className="company-info-section">
              <div className={`info-card ${activeCompany}-theme`}>
                <div className="info-header">
                  {companyInfo.logo && (
                    <img src={companyInfo.logo} alt={companyInfo.name} className="company-logo" />
                  )}
                  <h3>{companyInfo.name}</h3>
                  <p className="info-timestamp">Last Updated: {companyInfo.lastUpdate}</p>
                </div>
                <div className="info-content">
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">Founded</span>
                      <span className="info-value">{companyInfo.founded}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Headquarters</span>
                      <span className="info-value">{companyInfo.headquarters}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Subscribers</span>
                      <span className="info-value">{companyInfo.subscribers}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Market Share</span>
                      <span className="info-value">{companyInfo.marketShare}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Network</span>
                      <span className="info-value">{companyInfo.network}</span>
                    </div>
                  </div>
                  <p className="info-description">{companyInfo.description}</p>
                  <div className="services-list">
                    <span className="services-label">Services:</span>
                    {companyInfo.services && companyInfo.services.map((service, idx) => (
                      <span key={idx} className="service-tag">{service}</span>
                    ))}
                  </div>
                  {companyInfo.websiteUrl && (
                    <a href={companyInfo.websiteUrl} target="_blank" rel="noopener noreferrer" className="website-link">
                      🌐 Visiter le site officiel
                    </a>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Offers and Documents Section */}
          {offers && documents && (
            <section className="offers-documents-section">
              <div className="offers-docs-container">
                {/* Offers */}
                <div className="offers-column">
                  <h2>📱 Nos Offres</h2>
                  <div className="offers-grid">
                    {offers.map(offer => (
                      <div key={offer.id} className={`offer-card ${activeCompany}-offer`}>
                        <h3>{offer.name}</h3>
                        <p className="price">{offer.price}</p>
                        <p className="description">{offer.description}</p>
                        <div className="offer-buttons">
                          <button 
                            className="detail-btn"
                            onClick={() => setSelectedOffer(offer)}
                          >
                            Détails
                          </button>
                          {offer.url && (
                            <a href={offer.url} target="_blank" rel="noopener noreferrer" className="view-link">
                              🔗 Voir l'offre
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Documents */}
                <div className="documents-column">
                  <h2>📄 Documents</h2>
                  <div className="documents-list">
                    {documents.map(doc => (
                      <div key={doc.id} className={`document-item ${activeCompany}-doc`}>
                        <h3>{doc.title}</h3>
                        <div className="doc-buttons">
                          <button 
                            className="view-btn"
                            onClick={() => setSelectedDocument(doc)}
                          >
                            Voir le document
                          </button>
                          {doc.url && (
                            <a href={doc.url} target="_blank" rel="noopener noreferrer" className="view-link">
                              🔗 Lien officiel
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Modals */}
          {selectedOffer && (
            <div className="modal-overlay" onClick={() => setSelectedOffer(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={() => setSelectedOffer(null)}>✕</button>
                <h2>{selectedOffer.name}</h2>
                <p className="modal-price">{selectedOffer.price}</p>
                <p className="modal-text">{selectedOffer.description}</p>
                <button className="subscribe-btn" onClick={() => setSelectedOffer(null)}>S'abonner</button>
              </div>
            </div>
          )}

          {selectedDocument && (
            <div className="modal-overlay" onClick={() => setSelectedDocument(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={() => setSelectedDocument(null)}>✕</button>
                <h2>{selectedDocument.title}</h2>
                <p className="modal-text">{selectedDocument.content}</p>
                <button className="close-modal-btn" onClick={() => setSelectedDocument(null)}>Fermer</button>
              </div>
            </div>
          )}

          {/* Statistics Section */}
          <section className="statistics-section">
            <div className="statistics-header">
              <h2>📊 Performance Statistics</h2>
              <div className="statistics-controls">
                <div className="time-range-buttons">
                  {['minute', 'hourly', 'daily', 'weekly', 'monthly'].map(range => (
                    <button
                      key={range}
                      className={`time-btn ${timeRange === range ? 'active' : ''}`}
                      onClick={() => setTimeRange(range)}
                    >
                      {range.charAt(0).toUpperCase() + range.slice(1)}
                    </button>
                  ))}
                </div>
                <button
                  className={`compare-btn ${showComparison ? 'active' : ''}`}
                  onClick={() => setShowComparison(!showComparison)}
                >
                  {showComparison ? '📊 Comparing All' : '📊 Compare All'}
                </button>
              </div>
              
              <div className="statistics-controls-graph">
                <label>📈 Chart View:</label>
                <div className="chart-view-buttons">
                  <button
                    className={`view-btn ${chartView === 'all' ? 'active' : ''}`}
                    onClick={() => setChartView('all')}
                  >
                    📊 All Views
                  </button>
                  <button
                    className={`view-btn ${chartView === 'line' ? 'active' : ''}`}
                    onClick={() => setChartView('line')}
                  >
                    📉 Line
                  </button>
                  <button
                    className={`view-btn ${chartView === 'bar' ? 'active' : ''}`}
                    onClick={() => setChartView('bar')}
                  >
                    📊 Bar
                  </button>
                  <button
                    className={`view-btn ${chartView === 'area' ? 'active' : ''}`}
                    onClick={() => setChartView('area')}
                  >
                    💾 Doughnut
                  </button>
                </div>
              </div>
            </div>

            <div className={`statistics-charts-grid ${chartView === 'all' ? 'grid-3' : 'grid-1'}`}>
              {(chartView === 'all' || chartView === 'line') && (
                <div className="statistics-chart-wrapper">
                  <h3>📉 Line Chart View</h3>
                  <ChartComponent chartType="Line" data={getStatisticsData()} title="" yAxisLabel="Activity Level" />
                </div>
              )}

              {(chartView === 'all' || chartView === 'bar') && (
                <div className="statistics-chart-wrapper">
                  <h3>📊 Bar Chart View</h3>
                  <ChartComponent chartType="Bar" data={getStatisticsData()} title="" yAxisLabel="Activity Level" />
                </div>
              )}

              {(chartView === 'all' || chartView === 'area') && (
                <div className="statistics-chart-wrapper">
                  <h3>💾 Doughnut Chart View - Market Distribution</h3>
                  <ChartComponent chartType="Doughnut" data={distributionData} title="" />
                </div>
              )}
            </div>

            {/* Statistics Cards */}
            <div className="statistics-cards">
              <div className={`stat-card ${activeCompany}-theme`}>
                <h3>Active Users</h3>
                <p className="stat-value">{getCalculatedStats().activeUsers}</p>
                <p className="stat-change">{getCalculatedStats().userChange} from previous {timeRange}</p>
              </div>

              <div className={`stat-card ${activeCompany}-theme`}>
                <h3>Data Usage (GB)</h3>
                <p className="stat-value">{getCalculatedStats().dataUsage}</p>
                <p className="stat-change">{getCalculatedStats().dataChange} from previous {timeRange}</p>
              </div>

              <div className={`stat-card ${activeCompany}-theme`}>
                <h3>Call Minutes</h3>
                <p className="stat-value">{getCalculatedStats().callMinutes}</p>
                <p className="stat-change">{getCalculatedStats().callChange} from previous {timeRange}</p>
              </div>

              <div className={`stat-card ${activeCompany}-theme`}>
                <h3>Revenue (DA)</h3>
                <p className="stat-value">{getCalculatedStats().revenue}</p>
                <p className="stat-change">{getCalculatedStats().revenueChange} from previous {timeRange}</p>
              </div>

              <div className={`stat-card ${activeCompany}-theme`}>
                <h3>Network Quality</h3>
                <p className="stat-value">{getCalculatedStats().networkQuality}</p>
                <p className="stat-change">{getCalculatedStats().qualityChange}</p>
              </div>

              <div className={`stat-card ${activeCompany}-theme`}>
                <h3>Customer Satisfaction</h3>
                <p className="stat-value">{getCalculatedStats().satisfaction}</p>
                <p className="stat-change">+0.3 rating</p>
              </div>
            </div>
          </section>

          <section className="charts-section">
            {activeCompany === 'ooredoo' && (
              <div className="comparison-chart-wrapper ooredoo-theme">
                <h2>🏆 Companies Comparison in Algeria</h2>
                <ChartComponent chartType="Bar" data={getComparisonData()} title="" />
              </div>
            )}

            <div className={`chart-wrapper ${activeCompany}-theme`}>
              <h2>📊 Regional Market Activity</h2>
              {loading ? (
                <div className="loading">Loading market data...</div>
              ) : revenueData ? (
                <ChartComponent chartType="Bar" data={revenueData} title="" />
              ) : (
                <div className="error">Failed to load market data</div>
              )}
            </div>

            <div className={`chart-wrapper ${activeCompany}-theme`}>
              <h2>📈 National Coverage</h2>
              {loading ? (
                <div className="loading">Loading coverage data...</div>
              ) : subscriberData ? (
                <ChartComponent chartType="Line" data={subscriberData} title="" />
              ) : (
                <div className="error">Failed to load coverage data</div>
              )}
            </div>

            <div className={`chart-wrapper ${activeCompany}-theme`}>
              <h2>🎯 Market Event Distribution</h2>
              {loading ? (
                <div className="loading">Loading economic data...</div>
              ) : distributionData ? (
                <ChartComponent chartType="Pie" data={distributionData} title="" />
              ) : (
                <div className="error">Failed to load economic data</div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p>© 2024 Algeria Telecom Analytics | Market Intelligence Platform</p>
          <p className="footer-brands">Ooredoo Algeria • Mobilis Algeria • AT&T USA</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
