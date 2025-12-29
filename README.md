# 📊 Telecommunications Dashboard

A modern, real-time analytics dashboard for multi-company telecommunications providers, featuring comprehensive statistics, interactive charts, and service offerings for USA (AT&T, Verizon) and Algerian (Ooredoo, Mobilis) telecom companies.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=flat&logo=vite&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.5.1-FF6384?style=flat&logo=chartdotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

---

## ✨ Features

### 📈 Real-Time Analytics
- **Revenue Tracking**: Market revenue breakdown by region with interactive bar charts
- **Network Coverage**: Regional coverage statistics and subscriber distribution
- **Business Events**: Distribution of major business initiatives (5G expansion, IoT solutions, etc.)
- **Daily Statistics**: Data usage, new subscribers, churn rates, and network incidents

### 🏢 Multi-Company Support
- **AT&T** (USA) - 84.7M subscribers, 34.5% market share
- **Verizon** (USA) - 92.3M subscribers, 37.8% market share
- **Ooredoo** (Algeria) - 27.3M subscribers, 35.2% market share
- **Mobilis** (Algeria) - 19.8M subscribers, 25.5% market share

### 📱 Service Offerings
- Browse available plans and packages for each provider
- Direct links to official company websites
- Pricing and feature comparisons

### 📄 Official Documentation
- Terms of Service
- Privacy Policies
- Coverage Maps
- Annual Reports

### 🎨 Modern UI/UX
- Responsive design for all screen sizes
- Interactive charts powered by Chart.js
- Smooth animations and transitions
- Company-branded color schemes

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 16.x or higher
- **npm** 7.x or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ooredoo-dashboard.git
   cd ooredoo-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to http://localhost:5173
   ```

### Backend Setup

The dashboard requires a backend API server to function properly.

1. **Navigate to the backend directory**
   ```bash
   cd backend
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   node server.js
   ```

4. **Backend runs on**
   ```
   http://localhost:3000
   ```

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production-ready bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## 🏗️ Project Structure

```
ooredoo-dashboard/
├── backend/                 # Express.js API server
│   ├── server.js           # Main server file with 7 API endpoints
│   └── package.json        # Backend dependencies
├── src/
│   ├── components/         # React components
│   │   ├── CompanySelector.jsx
│   │   ├── RevenueChart.jsx
│   │   ├── CoverageChart.jsx
│   │   └── EventsChart.jsx
│   ├── styles/            # Component-specific styles
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main application component
│   ├── App.css            # Global styles
│   └── main.jsx           # Application entry point
├── public/                # Static assets
├── ARCHITECTURE_DIAGRAM.md # Detailed system architecture
├── package.json           # Project dependencies
└── vite.config.js         # Vite configuration
```

---

## 🔌 API Endpoints

The backend provides 7 RESTful endpoints:

| Endpoint | Description | Query Params |
|----------|-------------|--------------|
| `GET /api/stats/revenue` | Revenue by region | `?company=att` |
| `GET /api/stats/subscribers` | Network coverage stats | `?company=att` |
| `GET /api/stats/distribution` | Business events distribution | `?company=att` |
| `GET /api/company/info` | Company information | `?company=att` |
| `GET /api/stats/daily` | Daily statistics | `?company=att` |
| `GET /api/company/offers` | Service offerings | `?company=att` |
| `GET /api/company/documents` | Official documents | `?company=att` |

**Supported company values**: `att`, `verizon`, `ooredoo`, `mobilis`

For detailed API documentation, see [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md)

---

## 💻 Tech Stack

### Frontend
- **React 19.2.0** - UI framework
- **Vite 7.2.4** - Build tool and dev server
- **Chart.js 4.5.1** - Data visualization
- **react-chartjs-2 5.3.1** - React wrapper for Chart.js

### Backend
- **Express.js** - REST API server
- **Node.js** - Runtime environment
- **CORS** - Cross-origin resource sharing

### Development Tools
- **ESLint** - Code linting
- **Vite Plugin React** - Fast refresh support

---

## 🎯 Usage

1. **Select a Company**: Click on any of the four company buttons (AT&T, Verizon, Ooredoo, Mobilis)
2. **View Analytics**: Explore revenue charts, coverage maps, and business event distributions
3. **Browse Offers**: Check available service plans and pricing
4. **Access Documents**: View official company documentation and policies

---

## 🔐 Security Features

- ✅ CORS enabled for authorized origins
- ✅ Request logging with timestamps
- ✅ Company parameter validation
- ✅ Error handling with fallbacks
- ✅ No sensitive data exposure

---

## 📈 Performance

- **Fast Refresh**: Instant HMR with Vite
- **Optimized Build**: Production bundle with code splitting
- **Lazy Loading**: Components loaded on demand
- **Efficient Charts**: Canvas-based rendering with Chart.js

---

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

For questions or issues:
- **Email**: support@telecom-dashboard.com
- **Documentation**: [Architecture Diagram](./ARCHITECTURE_DIAGRAM.md)
- **Issues**: [GitHub Issues](https://github.com/yourusername/ooredoo-dashboard/issues)

---

## 🙏 Acknowledgments

- **AT&T** - For providing public API access
- **Verizon** - For network statistics
- **Ooredoo Algeria** - For regional data
- **Mobilis** - For market information
- **Chart.js** - For excellent charting library
- **React Team** - For the amazing framework

---

## 📊 Project Status

**Version**: 2.0  
**Status**: ✅ Production Ready  
**Last Updated**: December 2025

---

**Built with ❤️ by the Telecom Dashboard Team**
