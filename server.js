const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'Nepal Renewable Energy Planner',
        googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY 
    });
});

app.get('/calculator/:type', (req, res) => {
    const { type } = req.params;
    const validTypes = ['solar', 'hydropower', 'geothermal'];
    
    if (!validTypes.includes(type)) {
        return res.status(404).render('404');
    }
    
    res.render('calculator', { 
        type,
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} Calculator`,
        googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY
    });
});

app.post('/api/calculate/:type', (req, res) => {
    const { type } = req.params;
    const calculationData = req.body;
    
    try {
        let result;
        switch(type) {
            case 'solar':
                result = calculateSolar(calculationData);
                break;
            case 'hydropower':
                result = calculateHydropower(calculationData);
                break;
            case 'geothermal':
                result = calculateGeothermal(calculationData);
                break;
            default:
                return res.status(400).json({ error: 'Invalid calculation type' });
        }
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Calculation failed', details: error.message });
    }
});

app.get('/api/subsidies', (req, res) => {
    const subsidies = getGovernmentSubsidies();
    res.json(subsidies);
});

// Calculation functions
function calculateSolar(data) {
    const { capacity, location, roofArea, energyConsumption } = data;
    
    // Nepal solar irradiance data (kWh/m²/day)
    const solarIrradiance = getSolarIrradiance(location);
    const systemEfficiency = 0.85;
    const panelEfficiency = 0.20;
    
    const dailyGeneration = capacity * solarIrradiance * systemEfficiency;
    const monthlyGeneration = dailyGeneration * 30;
    const annualGeneration = dailyGeneration * 365;
    
    // Cost calculations (NPR)
    const costPerKW = 120000; // NPR per kW
    const installationCost = capacity * costPerKW;
    const maintenanceCostAnnual = installationCost * 0.02;
    
    // Payback calculation
    const electricityRate = 12; // NPR per kWh
    const annualSavings = annualGeneration * electricityRate;
    const paybackPeriod = installationCost / annualSavings;
    
    return {
        capacity,
        dailyGeneration: Math.round(dailyGeneration * 100) / 100,
        monthlyGeneration: Math.round(monthlyGeneration * 100) / 100,
        annualGeneration: Math.round(annualGeneration * 100) / 100,
        installationCost,
        maintenanceCostAnnual,
        annualSavings,
        paybackPeriod: Math.round(paybackPeriod * 100) / 100,
        co2Reduction: Math.round(annualGeneration * 0.82 * 100) / 100, // kg CO2/year
        suitabilityScore: calculateSolarSuitability(location, roofArea)
    };
}

function calculateHydropower(data) {
    const { head, flow, efficiency = 0.8 } = data;
    
    // Power calculation: P = ρ * g * Q * H * η
    const density = 1000; // kg/m³
    const gravity = 9.81; // m/s²
    const power = (density * gravity * flow * head * efficiency) / 1000; // kW
    
    const annualGeneration = power * 24 * 365 * 0.7; // 70% capacity factor
    
    // Cost calculations (NPR)
    const costPerKW = 200000; // NPR per kW
    const installationCost = power * costPerKW;
    const maintenanceCostAnnual = installationCost * 0.03;
    
    const electricityRate = 12;
    const annualRevenue = annualGeneration * electricityRate;
    const paybackPeriod = installationCost / annualRevenue;
    
    return {
        power: Math.round(power * 100) / 100,
        annualGeneration: Math.round(annualGeneration * 100) / 100,
        installationCost,
        maintenanceCostAnnual,
        annualRevenue,
        paybackPeriod: Math.round(paybackPeriod * 100) / 100,
        co2Reduction: Math.round(annualGeneration * 0.82 * 100) / 100,
        suitabilityScore: calculateHydropowerSuitability(head, flow)
    };
}

function calculateGeothermal(data) {
    const { depth, temperature, area } = data;
    
    // Simplified geothermal calculation
    const heatFlux = (temperature - 15) * 0.05; // kW/m²
    const totalCapacity = area * heatFlux;
    const annualGeneration = totalCapacity * 24 * 365 * 0.9; // 90% capacity factor
    
    // Cost calculations (NPR)
    const costPerKW = 300000; // NPR per kW (higher due to drilling)
    const installationCost = totalCapacity * costPerKW;
    const maintenanceCostAnnual = installationCost * 0.04;
    
    const electricityRate = 12;
    const annualRevenue = annualGeneration * electricityRate;
    const paybackPeriod = installationCost / annualRevenue;
    
    return {
        capacity: Math.round(totalCapacity * 100) / 100,
        annualGeneration: Math.round(annualGeneration * 100) / 100,
        installationCost,
        maintenanceCostAnnual,
        annualRevenue,
        paybackPeriod: Math.round(paybackPeriod * 100) / 100,
        co2Reduction: Math.round(annualGeneration * 0.82 * 100) / 100,
        suitabilityScore: calculateGeothermalSuitability(depth, temperature)
    };
}

function getSolarIrradiance(location) {
    // Nepal solar irradiance varies by region
    const irradianceMap = {
        'kathmandu': 4.5,
        'pokhara': 4.8,
        'chitwan': 4.6,
        'dharan': 4.4,
        'nepalgunj': 5.0,
        'default': 4.5
    };
    
    const city = location.toLowerCase();
    return irradianceMap[city] || irradianceMap.default;
}

function calculateSolarSuitability(location, roofArea) {
    const irradiance = getSolarIrradiance(location);
    const areaScore = Math.min(roofArea / 50, 1) * 30; // Max 30 points for area
    const irradianceScore = (irradiance / 5) * 40; // Max 40 points for irradiance
    const locationScore = 30; // Base location score for Nepal
    
    return Math.round(areaScore + irradianceScore + locationScore);
}

function calculateHydropowerSuitability(head, flow) {
    const headScore = Math.min(head / 100, 1) * 50; // Max 50 points for head
    const flowScore = Math.min(flow / 10, 1) * 50; // Max 50 points for flow
    
    return Math.round(headScore + flowScore);
}

function calculateGeothermalSuitability(depth, temperature) {
    const depthScore = Math.min(depth / 3000, 1) * 40; // Max 40 points for depth
    const tempScore = Math.min((temperature - 50) / 150, 1) * 60; // Max 60 points for temperature
    
    return Math.max(0, Math.round(depthScore + tempScore));
}

function getGovernmentSubsidies() {
    return {
        solar: {
            residential: {
                subsidy: "Up to 40% of system cost",
                maxAmount: "NPR 100,000",
                eligibility: "Households with monthly income below NPR 50,000",
                documents: ["Citizenship certificate", "Income certificate", "Land ownership document"]
            },
            commercial: {
                subsidy: "20% of system cost",
                maxAmount: "NPR 500,000",
                eligibility: "Registered businesses and industries",
                documents: ["Business registration", "Tax clearance", "Site plan"]
            }
        },
        hydropower: {
            micro: {
                subsidy: "Up to 60% of project cost",
                maxAmount: "NPR 2,000,000",
                eligibility: "Community-based projects up to 100kW",
                documents: ["Community agreement", "Environmental clearance", "Technical feasibility"]
            },
            small: {
                subsidy: "30% of project cost",
                maxAmount: "NPR 10,000,000",
                eligibility: "Projects between 100kW to 1MW",
                documents: ["EIA report", "Power purchase agreement", "Financial guarantee"]
            }
        },
        geothermal: {
            exploration: {
                subsidy: "50% of exploration cost",
                maxAmount: "NPR 5,000,000",
                eligibility: "Licensed developers",
                documents: ["Exploration license", "Technical proposal", "Financial capacity proof"]
            }
        }
    };
}

app.listen(PORT, () => {
    console.log(`Nepal Renewable Energy Planner running on port ${PORT}`);
});