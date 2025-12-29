# Nepal Renewable Energy Planner

A comprehensive web application for planning renewable energy projects in Nepal, featuring calculators for solar, hydropower, and geothermal systems with cost estimation, site suitability analysis, and government subsidy information.

## Features

### 🌞 Solar Power Calculator
- System capacity and energy generation calculations
- Rooftop and ground-mounted system analysis
- Cost-benefit analysis with payback period
- Site suitability scoring based on location and roof area

### 💧 Hydropower Calculator
- Micro and small hydropower system calculations
- Head and flow rate analysis
- Power output and annual generation estimates
- Environmental impact considerations

### 🔥 Geothermal Calculator
- Ground source heat pump calculations
- Drilling depth and temperature analysis
- System efficiency and capacity estimates
- Long-term cost projections

### 🗺️ Interactive Features
- Google Maps integration for site selection
- Location-based solar irradiance data
- Site suitability visualization
- Renewable energy potential mapping

### 💰 Government Subsidies
- Up-to-date subsidy information
- Eligibility criteria and application requirements
- Maximum subsidy amounts and percentages
- Required documentation lists

## Technology Stack

- **Backend**: Node.js with Express.js
- **Frontend**: EJS templating, Tailwind CSS
- **Maps**: Google Maps API with Places library
- **Charts**: Chart.js for data visualization
- **Styling**: Tailwind CSS with custom components

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/nepal-renewable-energy-planner.git
cd nepal-renewable-energy-planner
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Edit `.env` and add your Google Maps API key:
```
GOOGLE_MAPS_API_KEY=your_api_key_here
PORT=3000
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:3000`

## Google Maps API Setup

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Restrict the API key to your domain for security
6. Add the API key to your `.env` file

## Usage

### Solar Calculator
1. Navigate to the Solar Calculator
2. Enter your location in Nepal
3. Specify system capacity (kW)
4. Input roof area and monthly energy consumption
5. Click "Calculate" to get detailed results

### Hydropower Calculator
1. Go to the Hydropower Calculator
2. Enter project location
3. Input head (elevation difference) in meters
4. Specify flow rate in m³/s
5. Set system efficiency (default 80%)
6. Calculate to see power output and costs

### Geothermal Calculator
1. Access the Geothermal Calculator
2. Enter location and drilling depth
3. Input ground temperature at depth
4. Specify project area
5. Get capacity and cost estimates

## Project Structure

```
nepal-renewable-energy-planner/
├── public/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
├── views/
│   ├── index.ejs
│   └── calculator.ejs
├── server.js
├── package.json
├── .env.example
└── README.md
```

## API Endpoints

- `GET /` - Home page
- `GET /calculator/:type` - Calculator pages (solar, hydropower, geothermal)
- `POST /api/calculate/:type` - Calculation API
- `GET /api/subsidies` - Government subsidies information

## Calculation Methodology

### Solar Power
- Uses Nepal-specific solar irradiance data
- Accounts for system efficiency (85%) and panel efficiency (20%)
- Calculates daily, monthly, and annual generation
- Includes installation costs at NPR 120,000 per kW

### Hydropower
- Uses the formula: P = ρ × g × Q × H × η
- Where ρ = water density, g = gravity, Q = flow rate, H = head, η = efficiency
- Assumes 70% capacity factor for annual generation
- Installation cost at NPR 200,000 per kW

### Geothermal
- Simplified heat flux calculation based on temperature gradient
- Assumes 90% capacity factor
- Higher installation costs (NPR 300,000 per kW) due to drilling
- Includes depth and temperature suitability scoring

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Nepal Department of Electricity Development for subsidy information
- Solar and Wind Energy Resource Assessment (SWERA) for irradiance data
- Google Maps Platform for mapping services
- Tailwind CSS for styling framework

## Support

For support, email support@nepalenergy.com or create an issue on GitHub.

## Roadmap

- [ ] Add wind energy calculator
- [ ] Implement user accounts and project saving
- [ ] Add financial modeling with loan calculations
- [ ] Include weather data integration
- [ ] Add multi-language support (Nepali)
- [ ] Mobile app development
- [ ] Integration with local suppliers and installers

## Disclaimer

This tool provides estimates based on general calculations and should not be considered as professional engineering advice. Always consult with qualified professionals for actual project planning and implementation.