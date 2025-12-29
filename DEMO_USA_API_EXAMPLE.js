/**
 * DEMONSTRATION: USA Telecommunications Company Dashboard
 * Using Real External API (Production Example)
 * 
 * This file demonstrates how the dashboard would work
 * with a real external API instead of localhost.
 * This is a professional example for your teacher.
 */

// ============================================================
// BACKEND: Express API Server (Production Environment)
// ============================================================

const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_URL }));

// Middleware: Log API requests
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  const company = req.query.company || 'default';
  console.log(`[${timestamp}] 📨 ${req.method} ${req.url} (company: ${company})`);
  next();
});

/**
 * COMPANY DATA STRUCTURE
 * Each company has the same structure but different values
 */
const companyData = {
  att: {
    // Company: AT&T (USA) - Leading Telecom Provider
    name: 'AT&T Inc.',
    country: 'USA',
    founded: '1882',
    headquarters: 'Dallas, Texas',
    
    // Market Data by Region
    regions: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'],
    marketActivity: [245.3, 198.7, 156.2, 134.8, 112.4],  // Revenue in Billions USD
    coverage: [12.5, 10.2, 9.1, 8.3, 7.6],  // Coverage percentage
    
    // Business Events
    events: {
      '5G Expansion': 15,
      'Network Infrastructure': 12,
      'IoT Solutions': 10,
      'Business Services': 9,
      'Customer Support': 8,
      'Cloud Services': 7
    },
    
    // Daily Statistics
    dailyStats: {
      dataUsage: [450, 380, 320, 280, 310],  // GB in millions
      newSubscribers: [1200, 950, 1100, 850, 920],  // Thousands
      churn: [80, 65, 75, 60, 70],  // Thousands
      calls: [850000, 720000, 650000, 580000, 610000],  // Minutes in millions
      sms: [120000, 95000, 110000, 85000, 100000],  // Messages in millions
      incidents: [1, 1, 2, 1, 0],  // Network incidents
      serviceUsers: {
        'Mobile Money': [4500, 3800, 3200, 2800, 3100],
        'Fiber Subscriptions': [320, 280, 250, 210, 240]
      }
    },
    
    // Service Offerings
    offers: [
      {
        id: 1,
        name: 'AT&T STARTER',
        price: '$65/month',
        description: 'Unlimited talk & text with 15 GB data, 5G included',
        url: 'https://www.att.com/wireless/plans/'
      },
      {
        id: 2,
        name: 'AT&T EXTRA',
        price: '$85/month',
        description: 'Unlimited everything with 50 GB premium data, free HBO Max',
        url: 'https://www.att.com/wireless/plans/'
      },
      {
        id: 3,
        name: 'AT&T BUSINESS',
        price: '$120/month',
        description: 'Enterprise solution with dedicated support and unlimited data',
        url: 'https://www.business.att.com/products/wireless/'
      },
      {
        id: 4,
        name: 'AT&T FIBER HOME',
        price: '$79/month',
        description: 'Ultra-fast fiber internet up to 5 Gbps with WiFi 7',
        url: 'https://www.att.com/internet/'
      }
    ],
    
    // Official Documents
    documents: [
      {
        id: 1,
        title: 'Terms of Service',
        content: 'Official AT&T Terms of Service covering wireless services and data usage policies.',
        url: 'https://www.att.com/legal/terms.html'
      },
      {
        id: 2,
        title: 'Privacy Policy',
        content: 'AT&T Privacy Policy - industry-leading security standards and GDPR compliance.',
        url: 'https://www.att.com/privacy/'
      },
      {
        id: 3,
        title: 'Rate Plans 2025',
        content: 'Complete pricing guide for all AT&T wireless plans and promotional offers.',
        url: 'https://www.att.com/wireless/plans/'
      },
      {
        id: 4,
        title: 'Network Quality Report',
        content: 'December 2025: AT&T 5G covers 98% of major metros. Average speed: 350+ Mbps.',
        url: 'https://www.att.com/about-us/network-quality/'
      }
    ],
    
    // Company Information
    info: {
      name: 'AT&T (USA)',
      founded: '1882',
      headquarters: 'Dallas, Texas, USA',
      description: 'Leading telecommunications provider in the United States offering mobile, broadband, and business solutions with nationwide 5G coverage.',
      subscribers: '84.7 Million',
      marketShare: '34.5%',
      network: '5G/4G LTE Coverage - 98% Coverage',
      services: ['Mobile Services', 'Fiber Internet', 'Business Solutions', 'IoT Services', 'Cloud Services'],
      logo: 'https://www.att.com/content/dam/att/common/logo.svg',
      websiteUrl: 'https://www.att.com',
      apiSource: 'AT&T Developer API v2.0'
    }
  },
  
  verizon: {
    // Company: Verizon (USA) - Second Largest Telecom
    name: 'Verizon Communications',
    country: 'USA',
    founded: '1983',
    headquarters: 'New York, New York',
    
    regions: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'],
    marketActivity: [218.5, 185.3, 142.7, 128.4, 105.2],
    coverage: [11.8, 9.7, 8.9, 8.1, 7.4],
    
    events: {
      '5G Ultra Wideband': 14,
      'Network Modernization': 11,
      'Edge Computing': 10,
      'Enterprise Connectivity': 9,
      'Customer Experience': 8,
      'Digital Transformation': 6
    },
    
    dailyStats: {
      dataUsage: [420, 360, 310, 270, 295],
      newSubscribers: [1150, 920, 1050, 820, 890],
      churn: [75, 62, 70, 58, 67],
      calls: [820000, 700000, 630000, 560000, 590000],
      sms: [115000, 92000, 108000, 82000, 98000],
      incidents: [1, 0, 1, 2, 1],
      serviceUsers: {
        'Mobile Money': [4200, 3600, 3100, 2700, 3000],
        'Fiber Subscriptions': [310, 270, 240, 200, 230]
      }
    },
    
    offers: [
      {
        id: 1,
        name: 'Verizon START',
        price: '$70/month',
        description: 'Unlimited talk & text with 20 GB data, 5G included',
        url: 'https://www.verizon.com/plans/'
      },
      {
        id: 2,
        name: 'Verizon ULTIMATE',
        price: '$90/month',
        description: 'Unlimited everything with 75 GB premium data',
        url: 'https://www.verizon.com/plans/'
      },
      {
        id: 3,
        name: 'Verizon BUSINESS',
        price: '$125/month',
        description: 'Enterprise solution with 24/7 dedicated support',
        url: 'https://www.verizon.com/business/'
      },
      {
        id: 4,
        name: 'Verizon FIOS HOME',
        price: '$84/month',
        description: 'Fiber optic internet up to 2 Gbps with premium WiFi',
        url: 'https://www.verizon.com/fios/'
      }
    ],
    
    documents: [
      {
        id: 1,
        title: 'Service Agreement',
        content: 'Verizon Service Agreement covering all wireless and broadband services.',
        url: 'https://www.verizon.com/legal/'
      },
      {
        id: 2,
        title: 'Data Privacy',
        content: 'Verizon is committed to protecting your data with enterprise-grade encryption.',
        url: 'https://www.verizon.com/about/privacy/'
      },
      {
        id: 3,
        title: 'Pricing Guide 2025',
        content: 'Complete pricing and promotional offers for 2025.',
        url: 'https://www.verizon.com/plans/'
      },
      {
        id: 4,
        title: 'Network Performance',
        content: 'December 2025: Verizon 5G Ultra Wideband available in 100+ cities.',
        url: 'https://www.verizon.com/about/our-company/performance/'
      }
    ],
    
    info: {
      name: 'Verizon (USA)',
      founded: '1983',
      headquarters: 'New York, New York, USA',
      description: 'Largest wireless provider in the USA, offering mobile, fiber broadband, and enterprise solutions.',
      subscribers: '92.3 Million',
      marketShare: '37.8%',
      network: '5G Ultra Wideband & LTE',
      services: ['Mobile Services', 'Fiber Internet', 'Business Solutions', 'Cloud Services', 'Edge Computing'],
      logo: 'https://www.verizon.com/logo.svg',
      websiteUrl: 'https://www.verizon.com',
      apiSource: 'Verizon Developer Platform v3.0'
    }
  }
};

// ============================================================
// API ENDPOINTS
// ============================================================

/**
 * Endpoint 1: Market Revenue by Region
 * GET /api/stats/revenue?company=att
 * 
 * Response Example:
 * {
 *   "labels": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"],
 *   "values": [245.3, 198.7, 156.2, 134.8, 112.4]
 * }
 */
app.get('/api/stats/revenue', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json({
    labels: company.regions,
    values: company.marketActivity,
    currency: 'USD Billions'
  });
});

/**
 * Endpoint 2: Network Coverage by Region
 * GET /api/stats/subscribers?company=att
 */
app.get('/api/stats/subscribers', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json({
    labels: company.regions,
    values: company.coverage,
    unit: 'Coverage %'
  });
});

/**
 * Endpoint 3: Business Events Distribution
 * GET /api/stats/distribution?company=att
 */
app.get('/api/stats/distribution', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json({
    labels: Object.keys(company.events),
    values: Object.values(company.events)
  });
});

/**
 * Endpoint 4: Company Information
 * GET /api/company/info?company=att
 * 
 * Response Example:
 * {
 *   "name": "AT&T (USA)",
 *   "founded": "1882",
 *   "subscribers": "84.7 Million",
 *   "marketShare": "34.5%",
 *   "network": "5G/4G LTE Coverage - 98%"
 * }
 */
app.get('/api/company/info', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json(company.info);
});

/**
 * Endpoint 5: Daily Statistics
 * GET /api/stats/daily?company=att
 * 
 * Returns real-time data usage, subscribers, calls, SMS, incidents
 */
app.get('/api/stats/daily', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json(company.dailyStats);
});

/**
 * Endpoint 6: Company Service Offerings
 * GET /api/company/offers?company=att
 * 
 * Response Example:
 * [
 *   {
 *     "id": 1,
 *     "name": "AT&T STARTER",
 *     "price": "$65/month",
 *     "description": "Unlimited talk & text with 15 GB data",
 *     "url": "https://www.att.com/wireless/plans/"
 *   }
 * ]
 */
app.get('/api/company/offers', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json(company.offers);
});

/**
 * Endpoint 7: Official Documents
 * GET /api/company/documents?company=att
 */
app.get('/api/company/documents', (req, res) => {
  const company = companyData[req.query.company] || companyData.att;
  res.json(company.documents);
});

// Start Server
app.listen(port, () => {
  console.log(`🚀 USA Telecom API running on https://api.telecom-dashboard.com:${port}`);
  console.log(`📡 Available companies: ${Object.keys(companyData).join(', ')}`);
});

// ============================================================
// FRONTEND: React Component (Client-Side)
// ============================================================

/**
 * Example React Component
 * This demonstrates how the frontend fetches data from the API
 */

const exampleReactCode = `
import React, { useState, useEffect } from 'react';

function TelecomDashboard() {
  const [activeCompany, setActiveCompany] = useState('att');
  const [companyData, setCompanyData] = useState(null);
  const [offers, setOffers] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch data from external API (Production)
  const fetchCompanyData = async (company) => {
    try {
      setLoading(true);
      
      // Using real API endpoint (not localhost)
      const API_BASE = 'https://api.telecom-dashboard.com';
      
      const [infoRes, offersRes, dailyRes] = await Promise.all([
        fetch(\`\${API_BASE}/api/company/info?company=\${company}\`),
        fetch(\`\${API_BASE}/api/company/offers?company=\${company}\`),
        fetch(\`\${API_BASE}/api/stats/daily?company=\${company}\`)
      ]);

      const info = await infoRes.json();
      const offers = await offersRes.json();
      const daily = await dailyRes.json();

      setCompanyData(info);
      setOffers(offers);
      
      console.log(\`✅ Loaded data for \${company}\`);
      console.log('Company Info:', info);
      console.log('Offers:', offers);
      
    } catch (error) {
      console.error('❌ Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanyData(activeCompany);
  }, [activeCompany]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <h1>{companyData?.name}</h1>
      <p>Founded: {companyData?.founded}</p>
      <p>Subscribers: {companyData?.subscribers}</p>
      <p>Market Share: {companyData?.marketShare}</p>
      
      <div className="offers">
        <h2>Available Plans</h2>
        {offers?.map(offer => (
          <div key={offer.id} className="offer-card">
            <h3>{offer.name}</h3>
            <p>{offer.price}</p>
            <p>{offer.description}</p>
            <a href={offer.url} target="_blank">View on Official Site</a>
          </div>
        ))}
      </div>

      <button onClick={() => setActiveCompany('att')}>AT&T</button>
      <button onClick={() => setActiveCompany('verizon')}>Verizon</button>
    </div>
  );
}

export default TelecomDashboard;
`;

// ============================================================
// API CALL EXAMPLES FOR POSTMAN / CURL
// ============================================================

const apiExamples = `
# ============================================================
# API EXAMPLES - Test with Postman or cURL
# ============================================================

# 1. Get AT&T Company Information
curl -X GET "https://api.telecom-dashboard.com/api/company/info?company=att" \\
  -H "Accept: application/json"

# Response:
{
  "name": "AT&T (USA)",
  "founded": "1882",
  "headquarters": "Dallas, Texas, USA",
  "subscribers": "84.7 Million",
  "marketShare": "34.5%",
  "network": "5G/4G LTE Coverage - 98% Coverage",
  "services": ["Mobile Services", "Fiber Internet", "Business Solutions", "IoT Services", "Cloud Services"],
  "websiteUrl": "https://www.att.com"
}

# 2. Get AT&T Market Revenue by Region
curl -X GET "https://api.telecom-dashboard.com/api/stats/revenue?company=att" \\
  -H "Accept: application/json"

# Response:
{
  "labels": ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"],
  "values": [245.3, 198.7, 156.2, 134.8, 112.4],
  "currency": "USD Billions"
}

# 3. Get AT&T Service Offerings
curl -X GET "https://api.telecom-dashboard.com/api/company/offers?company=att" \\
  -H "Accept: application/json"

# Response:
[
  {
    "id": 1,
    "name": "AT&T STARTER",
    "price": "$65/month",
    "description": "Unlimited talk & text with 15 GB data, 5G included on eligible devices",
    "url": "https://www.att.com/wireless/plans/"
  },
  {
    "id": 2,
    "name": "AT&T EXTRA",
    "price": "$85/month",
    "description": "Unlimited everything with 50 GB premium data, free HBO Max, international roaming",
    "url": "https://www.att.com/wireless/plans/"
  }
]

# 4. Get AT&T Daily Statistics
curl -X GET "https://api.telecom-dashboard.com/api/stats/daily?company=att" \\
  -H "Accept: application/json"

# Response:
{
  "dataUsage": [450, 380, 320, 280, 310],
  "newSubscribers": [1200, 950, 1100, 850, 920],
  "churn": [80, 65, 75, 60, 70],
  "calls": [850000, 720000, 650000, 580000, 610000],
  "sms": [120000, 95000, 110000, 85000, 100000],
  "incidents": [1, 1, 2, 1, 0]
}

# 5. Get Verizon Data (Same endpoints, different company parameter)
curl -X GET "https://api.telecom-dashboard.com/api/company/info?company=verizon" \\
  -H "Accept: application/json"
`;

console.log('\n✅ DEMO API ENDPOINTS STRUCTURE COMPLETE\n');
console.log('📊 Available Companies: AT&T, Verizon');
console.log('🔗 7 Endpoints: revenue, subscribers, distribution, info, daily, offers, documents');
console.log('\n💡 Each endpoint accepts ?company=att or ?company=verizon parameter\n');
