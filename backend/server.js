require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Enable CORS
app.use(cors({ origin: 'http://localhost:5173' }));

// Middleware to log API requests
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString('fr-FR');
  const method = req.method;
  const url = req.url;
  const company = req.query.company || 'default';
  console.log(`[${timestamp}] 📨 ${method} ${url} (company: ${company})`);
  next();
});

// Algeria-specific data for each company with new daily statistics
const companyData = {
  ooredoo: {
    regions: ['Algiers', 'Oran', 'Constantine', 'Annaba', 'Setif'],
    marketActivity: [125.5, 98.3, 76.2, 62.8, 81.4],
    coverage: [8.5, 6.2, 4.8, 3.9, 4.1],
    events: { 'Network Upgrades': 12, '4G/5G Expansion': 8, 'Enterprise Solutions': 9, 'Customer Support': 6, 'Infrastructure Investment': 7, 'Service Innovation': 5 },
    dailyStats: {
      dataUsage: [120, 90, 85, 60, 70],
      newSubscribers: [500, 350, 420, 300, 250],
      churn: [50, 40, 35, 30, 20],
      calls: [150000, 120000, 80000, 60000, 70000],
      sms: [30000, 25000, 18000, 15000, 20000],
      incidents: [2, 0, 1, 3, 1],
      serviceUsers: {
        'Mobile Money': [1200, 900, 700, 400, 600],
        'Fiber Subscriptions': [80, 60, 50, 40, 30]
      }
    },
    offers: [
      { id: 1, name: 'OOREDOO LITE', price: '999 DA', description: 'Plan mobile avec 5 GB de données et appels illimités dans le réseau national', url: 'https://www.ooredoo.dz/fr/particuliers/forfaits-mobiles/lite' },
      { id: 2, name: 'OOREDOO PLUS', price: '1499 DA', description: 'Plan premium avec 20 GB de données, SMS illimités et roaming gratuit', url: 'https://www.ooredoo.dz/fr/particuliers/forfaits-mobiles/plus' },
      { id: 3, name: 'OOREDOO BUSINESS', price: '2999 DA', description: 'Solution professionnelle avec support 24/7, lignes supplémentaires et gestion centralisée', url: 'https://www.ooredoo.dz/fr/entreprises/solutions-professionnelles' },
      { id: 4, name: 'OOREDOO FIBER', price: '2500 DA', description: 'Internet fibre à très haut débit jusqu\'à 1 Gbps avec WiFi 6 gratuit', url: 'https://www.ooredoo.dz/fr/particuliers/internet-fixe/fiber' }
    ],
    documents: [
      { id: 1, title: 'Conditions Générales de Service', content: 'Document officiel de Ooredoo décrivant les conditions d\'utilisation, les droits et les obligations des clients. Mise à jour: Décembre 2025', url: 'https://www.ooredoo.dz/fr/legal/conditions-generales' },
      { id: 2, title: 'Politique de Confidentialité', content: 'Notre engagement envers la protection de vos données personnelles. Ooredoo respecte les normes internationales de sécurité.', url: 'https://www.ooredoo.dz/fr/legal/politique-confidentialite' },
      { id: 3, title: 'Guide Tarifaire 2025', content: 'Tarifs compllets et offres promotionnelles valides jusqu\'au 31 décembre 2025. Voir aussi nos offres pour étudiants et seniors.', url: 'https://www.ooredoo.dz/fr/particuliers/offres' },
      { id: 4, title: 'Rapport d\'Activité', content: 'Résultats financiers 2025: Chiffre d\'affaires en croissance de 12%, expansion réseau 4G/5G achevée à 95% du territoire.', url: 'https://www.ooredoo.dz/fr/a-propos/rapports-activite' }
    ],
    info: {
      name: 'Ooredoo Algeria',
      founded: '2002',
      headquarters: 'Algiers, Algeria',
      description: 'Operateur leader des télécommunications en Algérie, fournissant services mobiles, internet fixe et solutions d\'entreprise.',
      subscribers: '27.3 Million',
      marketShare: '35.2%',
      network: '4G/5G LTE Coverage',
      services: ['Mobile Services', 'Fixed-line Internet', 'Enterprise Solutions', 'Digital Services'],
      logo: 'https://www.ooredoo.dz/assets/img/logo.svg',
      websiteUrl: 'https://www.ooredoo.dz',
      lastUpdate: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
    }
  },
  mobilis: {
    regions: ['Algiers', 'Blida', 'Tizi Ouzou', 'Bouira', 'Boumerdes'],
    marketActivity: [92.7, 54.3, 48.6, 31.2, 35.8],
    coverage: [6.2, 3.5, 3.8, 2.1, 2.4],
    events: { 'Coverage Expansion': 10, '3G/4G Rollout': 6, 'Prepaid Growth': 8, 'Regional Outreach': 5, 'Cost Optimization': 4, 'Customer Retention': 4 },
    dailyStats: {
      dataUsage: [90, 70, 65, 50, 55],
      newSubscribers: [400, 250, 300, 180, 200],
      churn: [30, 25, 20, 15, 10],
      calls: [120000, 90000, 70000, 50000, 55000],
      sms: [25000, 20000, 15000, 12000, 13000],
      incidents: [1, 1, 0, 2, 1],
      serviceUsers: {
        'Mobile Money': [900, 700, 500, 300, 400],
        'Fiber Subscriptions': [50, 40, 35, 25, 30]
      }
    },
    offers: [
      { id: 1, name: 'MOBILIS START', price: '599 DA', description: 'Forfait économique avec 2 GB de données et accès gratuit aux réseaux sociaux', url: 'https://www.mobilis.dz/fr/particuliers/forfaits/start' },
      { id: 2, name: 'MOBILIS FAMILY', price: '1299 DA', description: 'Forfait famille pour 3 numéros avec 15 GB partagés et appels familiaux gratuits', url: 'https://www.mobilis.dz/fr/particuliers/forfaits/family' },
      { id: 3, name: 'MOBILIS PRO', price: '1999 DA', description: 'Forfait professionnel avec données illimitées, priorité réseau et support entreprise', url: 'https://www.mobilis.dz/fr/entreprises/solutions-pro' },
      { id: 4, name: 'MOBILIS INTERNET', price: '1999 DA', description: 'Accès internet haut débit résidentiel avec 100 Mbps et box WiFi inclus', url: 'https://www.mobilis.dz/fr/particuliers/internet-fixe' }
    ],
    documents: [
      { id: 1, title: 'Conditions Générales', content: 'Conditions contractuelles complètes pour tous les services Mobilis. Valides à partir du 1er janvier 2025.', url: 'https://www.mobilis.dz/fr/legal/conditions-generales' },
      { id: 2, title: 'Protection des Données', content: 'Mobilis protège vos informations personnelles selon les standards internationaux et la régulation algérienne.', url: 'https://www.mobilis.dz/fr/legal/donnees-personnelles' },
      { id: 3, title: 'Tarifs Mobilis 2025', content: 'Tous les tarifs actualisés 2025 avec réductions pour les clients fidèles et les contrats d\'entreprise.', url: 'https://www.mobilis.dz/fr/particuliers/offres' },
      { id: 4, title: 'Rapport Qualité Réseau', content: 'Décembre 2025: Couverture 4G atteint 92% du territoire national. Débit moyen 25 Mbps, parmi les meilleurs du marché.', url: 'https://www.mobilis.dz/fr/a-propos/rapports' }
    ],
    info: {
      name: 'Mobilis (Maroc Telecom Group)',
      founded: '2000',
      headquarters: 'Algiers, Algeria',
      description: 'Grand opérateur de télécommunications en Algérie, filiale du groupe Maroc Telecom.',
      subscribers: '19.8 Million',
      marketShare: '25.5%',
      network: '3G/4G LTE Coverage',
      services: ['Mobile Services', 'Prepaid Offers', 'Fixed Internet', 'Business Solutions'],
      logo: 'https://www.mobilis.dz/assets/img/logo.svg',
      websiteUrl: 'https://www.mobilis.dz',
      lastUpdate: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
    }
  },
  att: {
    regions: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'],
    marketActivity: [245.3, 198.7, 156.2, 134.8, 112.4],
    coverage: [12.5, 10.2, 9.1, 8.3, 7.6],
    events: { '5G Expansion': 15, 'Network Infrastructure': 12, 'IoT Solutions': 10, 'Business Services': 9, 'Customer Support': 8, 'Cloud Services': 7 },
    dailyStats: {
      dataUsage: [450, 380, 320, 280, 310],
      newSubscribers: [1200, 950, 1100, 850, 920],
      churn: [80, 65, 75, 60, 70],
      calls: [850000, 720000, 650000, 580000, 610000],
      sms: [120000, 95000, 110000, 85000, 100000],
      incidents: [1, 1, 2, 1, 0],
      serviceUsers: {
        'Mobile Money': [4500, 3800, 3200, 2800, 3100],
        'Fiber Subscriptions': [320, 280, 250, 210, 240]
      }
    },
    offers: [
      { id: 1, name: 'AT&T STARTER', price: '$65/month', description: 'Unlimited talk & text with 15 GB data, 5G included on eligible devices', url: 'https://www.att.com/wireless/plans/' },
      { id: 2, name: 'AT&T EXTRA', price: '$85/month', description: 'Unlimited everything with 50 GB premium data, free HBO Max, international roaming', url: 'https://www.att.com/wireless/plans/' },
      { id: 3, name: 'AT&T BUSINESS', price: '$120/month', description: 'Enterprise solution with dedicated support, unlimited data, and device management', url: 'https://www.business.att.com/products/wireless/' },
      { id: 4, name: 'AT&T FIBER HOME', price: '$79/month', description: 'Ultra-fast fiber internet up to 5 Gbps, free WiFi 7 router, 24/7 support included', url: 'https://www.att.com/internet/' }
    ],
    documents: [
      { id: 1, title: 'Terms of Service', content: 'Official AT&T Terms of Service covering wireless services, data usage policies, and customer obligations. Last updated: December 2025', url: 'https://www.att.com/legal/terms.html' },
      { id: 2, title: 'Privacy Policy', content: 'AT&T is committed to protecting your personal data with industry-leading security standards and GDPR compliance.', url: 'https://www.att.com/privacy/' },
      { id: 3, title: 'Rate Plans 2025', price: 'Download', content: 'Complete pricing guide for all AT&T wireless plans, business solutions, and promotional offers valid through 2025.', url: 'https://www.att.com/wireless/plans/' },
      { id: 4, title: 'Network Quality Report', content: 'December 2025: AT&T 5G now covers 98% of major metros. Average download speed: 350+ Mbps. Customer satisfaction: 4.7/5.', url: 'https://www.att.com/about-us/network-quality/' }
    ],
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
      lastUpdate: new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' })
    }
  }
};

// Helper to get company object
const getCompanyData = (req) => {
  const company = req.query.company || 'ooredoo';
  return companyData[company] || companyData.ooredoo;
};

// Optional: fetch real API data if available
const fetchRapidAPIData = async (url, host) => {
  try {
    const options = {
      method: 'GET',
      url: url,
      headers: {
        'x-rapidapi-key': process.env.RAPIDAPI_KEY,
        'x-rapidapi-host': host
      },
      timeout: 5000
    };
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.error('RapidAPI Error:', error.message);
    return null;
  }
};

/* -------------------------
   Existing Endpoints
   ------------------------- */








































   

// 1. Revenue (Bar chart)
app.get('/api/stats/revenue', async (req, res) => {
  const company = getCompanyData(req);
  res.json({ labels: company.regions, values: company.marketActivity });
});

// 2. Subscribers (Line chart)
app.get('/api/stats/subscribers', async (req, res) => {
  const company = getCompanyData(req);
  res.json({ labels: company.regions, values: company.coverage });
});

// 3. Event Distribution (Pie chart)
app.get('/api/stats/distribution', async (req, res) => {
  const company = getCompanyData(req);
  res.json({ labels: Object.keys(company.events), values: Object.values(company.events) });
});

// 4. Company Info
app.get('/api/company/info', (req, res) => {
  const company = getCompanyData(req);
  res.json(company.info);
});

// 5. **Daily Statistics Endpoint**
app.get('/api/stats/daily', (req, res) => {
  const company = getCompanyData(req);
  res.json(company.dailyStats);
});

// 6. **Company Offers Endpoint**
app.get('/api/company/offers', (req, res) => {
  const company = getCompanyData(req);
  res.json(company.offers);
});

// 7. **Company Documents Endpoint**
app.get('/api/company/documents', (req, res) => {
  const company = getCompanyData(req);
  res.json(company.documents);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend server is running' });
});

// Start server
app.listen(port, () => {
  console.log(`📡 Backend server running on http://localhost:${port}`);
});
