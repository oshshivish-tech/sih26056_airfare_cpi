import { RouteWeight, ScraperSourceStatus, CPIIndexPoint, FlightFare, OutlierRecord, AirlineCode, ScrapingSource, LeadTimeHorizon, DailyFarePoint } from '../types';
import { REPRESENTATIVE_CORRIDORS, BOOKING_HORIZONS, DATA_METADATA } from '../config/constants';

// Booking Lead-Time Window Weighting Matrix (Based on DGCA Domestic Passenger Booking Trends)
export const LEAD_TIME_WEIGHTS: Record<LeadTimeHorizon, { weightPercentage: number; description: string }> = {
  '1d':  { weightPercentage: 15.0, description: 'Urgent / Emergency Booking (1 Day Out)' },
  '7d':  { weightPercentage: 30.0, description: 'Short-Term / Business Booking (7 Days Out)' },
  '14d': { weightPercentage: 35.0, description: 'Standard Advance Purchase (14 Days Out)' },
  '15d': { weightPercentage: 35.0, description: 'Standard Advance Purchase (14 Days Out)' },
  '30d': { weightPercentage: 15.0, description: 'Leisure Travel Booking (30 Days Out)' },
  '45d': { weightPercentage: 5.0,  description: 'Far-Advance / Holiday Booking (45 Days Out)' },
};

// Top Indian Air Corridors based on DGCA Passenger Traffic Data & MoSPI Weighting Matrix
// Single source of truth derived from REPRESENTATIVE_CORRIDORS in src/config/constants.ts
export const MOCK_ROUTE_WEIGHTS: RouteWeight[] = REPRESENTATIVE_CORRIDORS.map(c => ({
  corridorId: c.corridorId,
  origin: c.origin,
  destination: c.destination,
  corridorName: c.corridorName,
  annualPassengersMillions: c.annualPassengersMillions,
  weightPercentage: c.normalizedPercentage, // Normalized basket weight w_c (sums to 100.0%)
  rawDgcaSharePercentage: c.rawDgcaSharePercentage, // Raw DGCA national passenger traffic share
  tierCategory: c.tierCategory,
  baseYearPrice: c.baseYearPrice
}));

// Scraping Engine Source Health Statuses (Rate-Limited Compliant Collection Policy)
export const MOCK_SCRAPER_SOURCES: ScraperSourceStatus[] = [
  {
    id: 'src-1',
    name: 'INDIGO_DIRECT',
    displayName: 'IndiGo Official Portal (goindigo.in)',
    type: 'AIRLINE_DIRECT',
    status: 'ONLINE',
    latencyMs: 340,
    successRate: 99.6,
    recordsExtracted24h: 14280,
    lastSyncTime: 'Just now (10s ago)',
    bypassStrategy: 'RATE_LIMITED_COMPLIANT',
    activeProxies: 4
  },
  {
    id: 'src-2',
    name: 'AIR_INDIA_DIRECT',
    displayName: 'Air India Web Direct (airindia.com)',
    type: 'AIRLINE_DIRECT',
    status: 'ONLINE',
    latencyMs: 410,
    successRate: 98.9,
    recordsExtracted24h: 11450,
    lastSyncTime: 'Just now (15s ago)',
    bypassStrategy: 'API_INTERCEPT',
    activeProxies: 4
  },
  {
    id: 'src-3',
    name: 'MAKEMYTRIP',
    displayName: 'MakeMyTrip OTA (makemytrip.com)',
    type: 'OTA_AGGREGATOR',
    status: 'ONLINE',
    latencyMs: 290,
    successRate: 99.8,
    recordsExtracted24h: 28400,
    lastSyncTime: 'Just now (5s ago)',
    bypassStrategy: 'API_INTERCEPT',
    activeProxies: 6
  },
  {
    id: 'src-4',
    name: 'EASEMYTRIP',
    displayName: 'EaseMyTrip OTA (easemytrip.com)',
    type: 'OTA_AGGREGATOR',
    status: 'ONLINE',
    latencyMs: 220,
    successRate: 99.9,
    recordsExtracted24h: 19800,
    lastSyncTime: 'Just now (8s ago)',
    bypassStrategy: 'RESILIENT_DOM_PARSER',
    activeProxies: 4
  },
  {
    id: 'src-5',
    name: 'YATRA',
    displayName: 'Yatra Online (yatra.com)',
    type: 'OTA_AGGREGATOR',
    status: 'DEGRADED',
    latencyMs: 890,
    successRate: 94.2,
    recordsExtracted24h: 8200,
    lastSyncTime: '2 mins ago',
    bypassStrategy: 'RATE_LIMITED_COMPLIANT',
    activeProxies: 2
  }
];

// Historical Airfare CPI Series (Monthly & Daily Data) for MoSPI Comparison
export const MOCK_CPI_HISTORICAL: CPIIndexPoint[] = [
  { date: '2025-10', periodLabel: 'Oct 2025', jevonsIndex: 100.0, dutotIndex: 100.0, weightedLaspeyresIndex: 100.0, officialMoSPICPIBaseline: 100.0, sampleCount: 14200, leadTimeFilter: 'ALL', yoyInflationRate: 4.2, momInflationRate: 0.0 },
  { date: '2025-11', periodLabel: 'Nov 2025', jevonsIndex: 102.3, dutotIndex: 102.8, weightedLaspeyresIndex: 102.1, officialMoSPICPIBaseline: 101.8, sampleCount: 15800, leadTimeFilter: 'ALL', yoyInflationRate: 4.8, momInflationRate: 2.1 },
  { date: '2025-12', periodLabel: 'Dec 2025', jevonsIndex: 114.5, dutotIndex: 116.2, weightedLaspeyresIndex: 115.2, officialMoSPICPIBaseline: 112.5, sampleCount: 18400, leadTimeFilter: 'ALL', yoyInflationRate: 8.9, momInflationRate: 12.8 },
  { date: '2026-01', periodLabel: 'Jan 2026', jevonsIndex: 106.8, dutotIndex: 107.5, weightedLaspeyresIndex: 106.2, officialMoSPICPIBaseline: 105.4, sampleCount: 16200, leadTimeFilter: 'ALL', yoyInflationRate: 5.1, momInflationRate: -6.7 },
  { date: '2026-02', periodLabel: 'Feb 2026', jevonsIndex: 103.4, dutotIndex: 104.1, weightedLaspeyresIndex: 103.1, officialMoSPICPIBaseline: 102.9, sampleCount: 17100, leadTimeFilter: 'ALL', yoyInflationRate: 4.5, momInflationRate: -3.2 },
  { date: '2026-03', periodLabel: 'Mar 2026', jevonsIndex: 105.1, dutotIndex: 105.8, weightedLaspeyresIndex: 104.9, officialMoSPICPIBaseline: 104.2, sampleCount: 16900, leadTimeFilter: 'ALL', yoyInflationRate: 5.3, momInflationRate: 1.6 },
  { date: '2026-04', periodLabel: 'Apr 2026', jevonsIndex: 108.9, dutotIndex: 109.8, weightedLaspeyresIndex: 108.5, officialMoSPICPIBaseline: 107.6, sampleCount: 19200, leadTimeFilter: 'ALL', yoyInflationRate: 6.7, momInflationRate: 3.6 },
  { date: '2026-05', periodLabel: 'May 2026', jevonsIndex: 118.2, dutotIndex: 120.4, weightedLaspeyresIndex: 117.8, officialMoSPICPIBaseline: 115.0, sampleCount: 22100, leadTimeFilter: 'ALL', yoyInflationRate: 9.8, momInflationRate: 8.5 },
  { date: '2026-06', periodLabel: 'Jun 2026', jevonsIndex: 112.6, dutotIndex: 113.9, weightedLaspeyresIndex: 112.1, officialMoSPICPIBaseline: 110.8, sampleCount: 20500, leadTimeFilter: 'ALL', yoyInflationRate: 7.2, momInflationRate: -4.7 },
  { date: '2026-07', periodLabel: 'Jul 2026', jevonsIndex: 107.4, dutotIndex: 108.1, weightedLaspeyresIndex: 107.0, officialMoSPICPIBaseline: 106.5, sampleCount: 18900, leadTimeFilter: 'ALL', yoyInflationRate: 5.4, momInflationRate: -4.6 },
  { date: '2026-08', periodLabel: 'Aug 2026', jevonsIndex: 109.8, dutotIndex: 110.6, weightedLaspeyresIndex: 109.4, officialMoSPICPIBaseline: 108.2, sampleCount: 21400, leadTimeFilter: 'ALL', yoyInflationRate: 6.1, momInflationRate: 2.2 },
  { date: '2026-10', periodLabel: 'Oct 2026 (Live - 31 Oct)', jevonsIndex: 113.7, dutotIndex: 115.0, weightedLaspeyresIndex: 113.7, officialMoSPICPIBaseline: 110.2, sampleCount: 113150, leadTimeFilter: 'ALL', yoyInflationRate: 8.5, momInflationRate: 2.1 },
  { date: '2026-11', periodLabel: 'Nov 2026 (Fcst)', jevonsIndex: 116.8, dutotIndex: 118.2, weightedLaspeyresIndex: 116.4, officialMoSPICPIBaseline: 114.5, sampleCount: 26000, leadTimeFilter: 'ALL', yoyInflationRate: 8.5, momInflationRate: 4.2 },
  { date: '2026-12', periodLabel: 'Dec 2026 (Fcst)', jevonsIndex: 121.2, dutotIndex: 123.0, weightedLaspeyresIndex: 120.8, officialMoSPICPIBaseline: 118.9, sampleCount: 28500, leadTimeFilter: 'ALL', yoyInflationRate: 10.4, momInflationRate: 3.8 },
];

// 30-Day Day-Wise (Daily) Airfare CPI Index & Daily Average Fare Tracking
export const MOCK_DAILY_CPI: DailyFarePoint[] = [
  { date: '2026-08-09', dayLabel: '09 Aug (Sun)', dailyJevonsIndex: 110.8, dailyAvgFare: 5380, movingAverage7d: 5210, scrapedQuotesCount: 1820, isWeekend: true },
  { date: '2026-08-10', dayLabel: '10 Aug (Mon)', dailyJevonsIndex: 108.2, dailyAvgFare: 5120, movingAverage7d: 5200, scrapedQuotesCount: 1750, isWeekend: false },
  { date: '2026-08-11', dayLabel: '11 Aug (Tue)', dailyJevonsIndex: 107.5, dailyAvgFare: 4980, movingAverage7d: 5180, scrapedQuotesCount: 1690, isWeekend: false },
  { date: '2026-08-12', dayLabel: '12 Aug (Wed)', dailyJevonsIndex: 107.9, dailyAvgFare: 5040, movingAverage7d: 5150, scrapedQuotesCount: 1710, isWeekend: false },
  { date: '2026-08-13', dayLabel: '13 Aug (Thu)', dailyJevonsIndex: 108.8, dailyAvgFare: 5190, movingAverage7d: 5160, scrapedQuotesCount: 1840, isWeekend: false },
  { date: '2026-08-14', dayLabel: '14 Aug (Fri)', dailyJevonsIndex: 113.2, dailyAvgFare: 5620, movingAverage7d: 5240, scrapedQuotesCount: 2100, isWeekend: true },
  { date: '2026-08-15', dayLabel: '15 Aug (Sat)', dailyJevonsIndex: 115.6, dailyAvgFare: 5850, movingAverage7d: 5310, scrapedQuotesCount: 2250, isWeekend: true },
  { date: '2026-08-16', dayLabel: '16 Aug (Sun)', dailyJevonsIndex: 114.8, dailyAvgFare: 5780, movingAverage7d: 5360, scrapedQuotesCount: 2180, isWeekend: true },
  { date: '2026-08-17', dayLabel: '17 Aug (Mon)', dailyJevonsIndex: 109.1, dailyAvgFare: 5210, movingAverage7d: 5380, scrapedQuotesCount: 1800, isWeekend: false },
  { date: '2026-08-18', dayLabel: '18 Aug (Tue)', dailyJevonsIndex: 108.0, dailyAvgFare: 5050, movingAverage7d: 5390, scrapedQuotesCount: 1720, isWeekend: false },
  { date: '2026-08-19', dayLabel: '19 Aug (Wed)', dailyJevonsIndex: 108.4, dailyAvgFare: 5110, movingAverage7d: 5400, scrapedQuotesCount: 1740, isWeekend: false },
  { date: '2026-08-20', dayLabel: '20 Aug (Thu)', dailyJevonsIndex: 109.2, dailyAvgFare: 5240, movingAverage7d: 5405, scrapedQuotesCount: 1810, isWeekend: false },
  { date: '2026-08-21', dayLabel: '21 Aug (Fri)', dailyJevonsIndex: 112.9, dailyAvgFare: 5590, movingAverage7d: 5400, scrapedQuotesCount: 2050, isWeekend: true },
  { date: '2026-08-22', dayLabel: '22 Aug (Sat)', dailyJevonsIndex: 114.2, dailyAvgFare: 5720, movingAverage7d: 5380, scrapedQuotesCount: 2190, isWeekend: true },
  { date: '2026-08-23', dayLabel: '23 Aug (Sun)', dailyJevonsIndex: 113.8, dailyAvgFare: 5680, movingAverage7d: 5370, scrapedQuotesCount: 2140, isWeekend: true },
  { date: '2026-08-24', dayLabel: '24 Aug (Mon)', dailyJevonsIndex: 108.7, dailyAvgFare: 5160, movingAverage7d: 5360, scrapedQuotesCount: 1780, isWeekend: false },
  { date: '2026-08-25', dayLabel: '25 Aug (Tue)', dailyJevonsIndex: 107.9, dailyAvgFare: 5020, movingAverage7d: 5360, scrapedQuotesCount: 1700, isWeekend: false },
  { date: '2026-08-26', dayLabel: '26 Aug (Wed)', dailyJevonsIndex: 108.3, dailyAvgFare: 5090, movingAverage7d: 5355, scrapedQuotesCount: 1730, isWeekend: false },
  { date: '2026-08-27', dayLabel: '27 Aug (Thu)', dailyJevonsIndex: 109.6, dailyAvgFare: 5280, movingAverage7d: 5360, scrapedQuotesCount: 1850, isWeekend: false },
  { date: '2026-08-28', dayLabel: '28 Aug (Fri)', dailyJevonsIndex: 113.5, dailyAvgFare: 5640, movingAverage7d: 5370, scrapedQuotesCount: 2120, isWeekend: true },
  { date: '2026-08-29', dayLabel: '29 Aug (Sat)', dailyJevonsIndex: 115.0, dailyAvgFare: 5810, movingAverage7d: 5380, scrapedQuotesCount: 2220, isWeekend: true },
  { date: '2026-08-30', dayLabel: '30 Aug (Sun)', dailyJevonsIndex: 114.5, dailyAvgFare: 5750, movingAverage7d: 5390, scrapedQuotesCount: 2170, isWeekend: true },
  { date: '2026-08-31', dayLabel: '31 Aug (Mon)', dailyJevonsIndex: 109.0, dailyAvgFare: 5200, movingAverage7d: 5398, scrapedQuotesCount: 1790, isWeekend: false },
  { date: '2026-09-01', dayLabel: '01 Sep (Tue)', dailyJevonsIndex: 108.5, dailyAvgFare: 5110, movingAverage7d: 5410, scrapedQuotesCount: 1760, isWeekend: false },
  { date: '2026-09-02', dayLabel: '02 Sep (Wed)', dailyJevonsIndex: 109.1, dailyAvgFare: 5180, movingAverage7d: 5420, scrapedQuotesCount: 1780, isWeekend: false },
  { date: '2026-09-03', dayLabel: '03 Sep (Thu)', dailyJevonsIndex: 110.4, dailyAvgFare: 5340, movingAverage7d: 5430, scrapedQuotesCount: 1890, isWeekend: false },
  { date: '2026-09-04', dayLabel: '04 Sep (Fri)', dailyJevonsIndex: 114.8, dailyAvgFare: 5790, movingAverage7d: 5450, scrapedQuotesCount: 2200, isWeekend: true },
  { date: '2026-09-05', dayLabel: '05 Sep (Sat)', dailyJevonsIndex: 116.2, dailyAvgFare: 5950, movingAverage7d: 5470, scrapedQuotesCount: 2310, isWeekend: true },
  { date: '2026-09-06', dayLabel: '06 Sep (Sun)', dailyJevonsIndex: 115.5, dailyAvgFare: 5880, movingAverage7d: 5490, scrapedQuotesCount: 2260, isWeekend: true },
  { date: '2026-09-07', dayLabel: '07 Sep (Mon)', dailyJevonsIndex: 111.4, dailyAvgFare: 5420, movingAverage7d: 5520, scrapedQuotesCount: 2480, isWeekend: false },
  { date: '2026-09-08', dayLabel: '08 Sep (Tue)', dailyJevonsIndex: 110.9, dailyAvgFare: 5350, movingAverage7d: 5540, scrapedQuotesCount: 2540, isWeekend: false },
  { date: '2026-09-09', dayLabel: '09 Sep (Wed)', dailyJevonsIndex: 110.4, dailyAvgFare: 5320, movingAverage7d: 5510, scrapedQuotesCount: 2590, isWeekend: false },
  { date: '2026-09-10', dayLabel: '10 Sep (Thu)', dailyJevonsIndex: 111.1, dailyAvgFare: 5390, movingAverage7d: 5490, scrapedQuotesCount: 2620, isWeekend: false },
  { date: '2026-09-11', dayLabel: '11 Sep (Fri)', dailyJevonsIndex: 114.6, dailyAvgFare: 5740, movingAverage7d: 5480, scrapedQuotesCount: 2850, isWeekend: true },
  { date: '2026-09-12', dayLabel: '12 Sep (Sat)', dailyJevonsIndex: 115.9, dailyAvgFare: 5910, movingAverage7d: 5470, scrapedQuotesCount: 2980, isWeekend: true },
  { date: '2026-09-13', dayLabel: '13 Sep (Sun)', dailyJevonsIndex: 115.2, dailyAvgFare: 5840, movingAverage7d: 5460, scrapedQuotesCount: 2910, isWeekend: true },
  { date: '2026-09-14', dayLabel: '14 Sep (Mon)', dailyJevonsIndex: 110.1, dailyAvgFare: 5360, movingAverage7d: 5440, scrapedQuotesCount: 2700, isWeekend: false },
  { date: '2026-09-15', dayLabel: '15 Sep (Tue)', dailyJevonsIndex: 107.4, dailyAvgFare: 5210, movingAverage7d: 5410, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-09-16', dayLabel: '16 Sep (Wed)', dailyJevonsIndex: 108.5, dailyAvgFare: 5260, movingAverage7d: 5390, scrapedQuotesCount: 3680, isWeekend: false },
  { date: '2026-09-17', dayLabel: '17 Sep (Thu)', dailyJevonsIndex: 110.9, dailyAvgFare: 5380, movingAverage7d: 5400, scrapedQuotesCount: 3720, isWeekend: false },
  { date: '2026-09-18', dayLabel: '18 Sep (Fri)', dailyJevonsIndex: 114.6, dailyAvgFare: 5740, movingAverage7d: 5440, scrapedQuotesCount: 3850, isWeekend: true },
  { date: '2026-09-19', dayLabel: '19 Sep (Sat)', dailyJevonsIndex: 116.1, dailyAvgFare: 5920, movingAverage7d: 5480, scrapedQuotesCount: 3950, isWeekend: true },
  { date: '2026-09-20', dayLabel: '20 Sep (Sun)', dailyJevonsIndex: 115.3, dailyAvgFare: 5830, movingAverage7d: 5500, scrapedQuotesCount: 3910, isWeekend: true },
  { date: '2026-09-21', dayLabel: '21 Sep (Mon)', dailyJevonsIndex: 111.1, dailyAvgFare: 5389, movingAverage7d: 5551, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-09-22', dayLabel: '22 Sep (Tue)', dailyJevonsIndex: 108.4, dailyAvgFare: 5250, movingAverage7d: 5538, scrapedQuotesCount: 3720, isWeekend: false },
  { date: '2026-09-23', dayLabel: '23 Sep (Wed)', dailyJevonsIndex: 108.9, dailyAvgFare: 5280, movingAverage7d: 5520, scrapedQuotesCount: 3680, isWeekend: false },
  { date: '2026-09-24', dayLabel: '24 Sep (Thu)', dailyJevonsIndex: 110.2, dailyAvgFare: 5350, movingAverage7d: 5510, scrapedQuotesCount: 3710, isWeekend: false },
  { date: '2026-09-25', dayLabel: '25 Sep (Fri)', dailyJevonsIndex: 114.2, dailyAvgFare: 5720, movingAverage7d: 5505, scrapedQuotesCount: 3840, isWeekend: true },
  { date: '2026-09-26', dayLabel: '26 Sep (Sat)', dailyJevonsIndex: 115.8, dailyAvgFare: 5890, movingAverage7d: 5515, scrapedQuotesCount: 3920, isWeekend: true },
  { date: '2026-09-27', dayLabel: '27 Sep (Sun)', dailyJevonsIndex: 115.0, dailyAvgFare: 5810, movingAverage7d: 5522, scrapedQuotesCount: 3880, isWeekend: true },
  { date: '2026-09-28', dayLabel: '28 Sep (Mon)', dailyJevonsIndex: 111.4, dailyAvgFare: 5395, movingAverage7d: 5528, scrapedQuotesCount: 3750, isWeekend: false },
  { date: '2026-09-29', dayLabel: '29 Sep (Tue)', dailyJevonsIndex: 106.8, dailyAvgFare: 5179, movingAverage7d: 5518, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-09-30', dayLabel: '30 Sep (Wed)', dailyJevonsIndex: 108.1, dailyAvgFare: 5244, movingAverage7d: 5513, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-01', dayLabel: '01 Oct (Thu)', dailyJevonsIndex: 110.1, dailyAvgFare: 5341, movingAverage7d: 5511, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-02', dayLabel: '02 Oct (Fri)', dailyJevonsIndex: 116.9, dailyAvgFare: 5672, movingAverage7d: 5504, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-03', dayLabel: '03 Oct (Sat)', dailyJevonsIndex: 120.3, dailyAvgFare: 5833, movingAverage7d: 5496, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-04', dayLabel: '04 Oct (Sun)', dailyJevonsIndex: 118.6, dailyAvgFare: 5753, movingAverage7d: 5488, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-05', dayLabel: '05 Oct (Mon)', dailyJevonsIndex: 109.2, dailyAvgFare: 5295, movingAverage7d: 5474, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-06', dayLabel: '06 Oct (Tue)', dailyJevonsIndex: 107.1, dailyAvgFare: 5196, movingAverage7d: 5476, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-07', dayLabel: '07 Oct (Wed)', dailyJevonsIndex: 107.4, dailyAvgFare: 5208, movingAverage7d: 5471, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-08', dayLabel: '08 Oct (Thu)', dailyJevonsIndex: 110.3, dailyAvgFare: 5350, movingAverage7d: 5472, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-09', dayLabel: '09 Oct (Fri)', dailyJevonsIndex: 118.7, dailyAvgFare: 5759, movingAverage7d: 5485, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-10', dayLabel: '10 Oct (Sat)', dailyJevonsIndex: 121.4, dailyAvgFare: 5890, movingAverage7d: 5493, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-11', dayLabel: '11 Oct (Sun)', dailyJevonsIndex: 119.8, dailyAvgFare: 5809, movingAverage7d: 5501, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-12', dayLabel: '12 Oct (Mon)', dailyJevonsIndex: 109.6, dailyAvgFare: 5315, movingAverage7d: 5504, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-13', dayLabel: '13 Oct (Tue)', dailyJevonsIndex: 107.5, dailyAvgFare: 5214, movingAverage7d: 5506, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-14', dayLabel: '14 Oct (Wed)', dailyJevonsIndex: 109.0, dailyAvgFare: 5286, movingAverage7d: 5518, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-15', dayLabel: '15 Oct (Thu)', dailyJevonsIndex: 112.4, dailyAvgFare: 5450, movingAverage7d: 5532, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-16', dayLabel: '16 Oct (Fri)', dailyJevonsIndex: 116.8, dailyAvgFare: 5667, movingAverage7d: 5519, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-17', dayLabel: '17 Oct (Sat)', dailyJevonsIndex: 121.2, dailyAvgFare: 5878, movingAverage7d: 5517, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-18', dayLabel: '18 Oct (Sun)', dailyJevonsIndex: 121.1, dailyAvgFare: 5872, movingAverage7d: 5526, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-19', dayLabel: '19 Oct (Mon)', dailyJevonsIndex: 110.2, dailyAvgFare: 5344, movingAverage7d: 5530, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-20', dayLabel: '20 Oct (Tue)', dailyJevonsIndex: 108.0, dailyAvgFare: 5240, movingAverage7d: 5534, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-21', dayLabel: '21 Oct (Wed)', dailyJevonsIndex: 108.4, dailyAvgFare: 5258, movingAverage7d: 5530, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-22', dayLabel: '22 Oct (Thu)', dailyJevonsIndex: 111.6, dailyAvgFare: 5412, movingAverage7d: 5524, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-23', dayLabel: '23 Oct (Fri)', dailyJevonsIndex: 117.3, dailyAvgFare: 5688, movingAverage7d: 5527, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-24', dayLabel: '24 Oct (Sat)', dailyJevonsIndex: 122.3, dailyAvgFare: 5932, movingAverage7d: 5535, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-25', dayLabel: '25 Oct (Sun)', dailyJevonsIndex: 119.5, dailyAvgFare: 5797, movingAverage7d: 5524, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-26', dayLabel: '26 Oct (Mon)', dailyJevonsIndex: 108.6, dailyAvgFare: 5269, movingAverage7d: 5514, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-27', dayLabel: '27 Oct (Tue)', dailyJevonsIndex: 106.0, dailyAvgFare: 5143, movingAverage7d: 5500, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-28', dayLabel: '28 Oct (Wed)', dailyJevonsIndex: 109.8, dailyAvgFare: 5324, movingAverage7d: 5509, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-29', dayLabel: '29 Oct (Thu)', dailyJevonsIndex: 111.1, dailyAvgFare: 5389, movingAverage7d: 5506, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-10-30', dayLabel: '30 Oct (Fri)', dailyJevonsIndex: 118.3, dailyAvgFare: 5738, movingAverage7d: 5513, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-10-31', dayLabel: '31 Oct (Sat)', dailyJevonsIndex: 121.3, dailyAvgFare: 5882, movingAverage7d: 5506, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-01', dayLabel: '01 Nov (Sun)', dailyJevonsIndex: 120.6, dailyAvgFare: 5851, movingAverage7d: 5514, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-02', dayLabel: '02 Nov (Mon)', dailyJevonsIndex: 110.1, dailyAvgFare: 5341, movingAverage7d: 5524, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-03', dayLabel: '03 Nov (Tue)', dailyJevonsIndex: 105.8, dailyAvgFare: 5133, movingAverage7d: 5523, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-04', dayLabel: '04 Nov (Wed)', dailyJevonsIndex: 109.0, dailyAvgFare: 5288, movingAverage7d: 5517, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-05', dayLabel: '05 Nov (Thu)', dailyJevonsIndex: 109.8, dailyAvgFare: 5324, movingAverage7d: 5508, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-06', dayLabel: '06 Nov (Fri)', dailyJevonsIndex: 118.7, dailyAvgFare: 5755, movingAverage7d: 5511, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-07', dayLabel: '07 Nov (Sat)', dailyJevonsIndex: 122.2, dailyAvgFare: 5928, movingAverage7d: 5517, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-08', dayLabel: '08 Nov (Sun)', dailyJevonsIndex: 121.5, dailyAvgFare: 5895, movingAverage7d: 5523, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-09', dayLabel: '09 Nov (Mon)', dailyJevonsIndex: 108.9, dailyAvgFare: 5280, movingAverage7d: 5515, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-10', dayLabel: '10 Nov (Tue)', dailyJevonsIndex: 106.5, dailyAvgFare: 5166, movingAverage7d: 5519, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-11', dayLabel: '11 Nov (Wed)', dailyJevonsIndex: 108.1, dailyAvgFare: 5242, movingAverage7d: 5513, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-12', dayLabel: '12 Nov (Thu)', dailyJevonsIndex: 110.0, dailyAvgFare: 5337, movingAverage7d: 5515, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-13', dayLabel: '13 Nov (Fri)', dailyJevonsIndex: 117.0, dailyAvgFare: 5675, movingAverage7d: 5503, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-14', dayLabel: '14 Nov (Sat)', dailyJevonsIndex: 120.4, dailyAvgFare: 5839, movingAverage7d: 5491, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-15', dayLabel: '15 Nov (Sun)', dailyJevonsIndex: 119.1, dailyAvgFare: 5775, movingAverage7d: 5473, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-16', dayLabel: '16 Nov (Mon)', dailyJevonsIndex: 108.9, dailyAvgFare: 5284, movingAverage7d: 5474, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-17', dayLabel: '17 Nov (Tue)', dailyJevonsIndex: 108.3, dailyAvgFare: 5253, movingAverage7d: 5486, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-18', dayLabel: '18 Nov (Wed)', dailyJevonsIndex: 109.5, dailyAvgFare: 5313, movingAverage7d: 5497, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-19', dayLabel: '19 Nov (Thu)', dailyJevonsIndex: 112.0, dailyAvgFare: 5431, movingAverage7d: 5510, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-20', dayLabel: '20 Nov (Fri)', dailyJevonsIndex: 117.9, dailyAvgFare: 5720, movingAverage7d: 5516, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-21', dayLabel: '21 Nov (Sat)', dailyJevonsIndex: 123.6, dailyAvgFare: 5994, movingAverage7d: 5539, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-22', dayLabel: '22 Nov (Sun)', dailyJevonsIndex: 121.5, dailyAvgFare: 5893, movingAverage7d: 5555, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-23', dayLabel: '23 Nov (Mon)', dailyJevonsIndex: 110.7, dailyAvgFare: 5371, movingAverage7d: 5568, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-24', dayLabel: '24 Nov (Tue)', dailyJevonsIndex: 108.2, dailyAvgFare: 5247, movingAverage7d: 5567, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-25', dayLabel: '25 Nov (Wed)', dailyJevonsIndex: 109.4, dailyAvgFare: 5304, movingAverage7d: 5566, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-26', dayLabel: '26 Nov (Thu)', dailyJevonsIndex: 110.9, dailyAvgFare: 5379, movingAverage7d: 5558, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-11-27', dayLabel: '27 Nov (Fri)', dailyJevonsIndex: 116.5, dailyAvgFare: 5651, movingAverage7d: 5548, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-28', dayLabel: '28 Nov (Sat)', dailyJevonsIndex: 121.9, dailyAvgFare: 5910, movingAverage7d: 5536, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-29', dayLabel: '29 Nov (Sun)', dailyJevonsIndex: 118.1, dailyAvgFare: 5727, movingAverage7d: 5513, scrapedQuotesCount: 3650, isWeekend: true },
  { date: '2026-11-30', dayLabel: '30 Nov (Mon)', dailyJevonsIndex: 110.8, dailyAvgFare: 5372, movingAverage7d: 5513, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-12-01', dayLabel: '01 Dec (Tue)', dailyJevonsIndex: 106.0, dailyAvgFare: 5141, movingAverage7d: 5498, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-12-02', dayLabel: '02 Dec (Wed)', dailyJevonsIndex: 107.2, dailyAvgFare: 5198, movingAverage7d: 5483, scrapedQuotesCount: 3650, isWeekend: false },
  { date: '2026-12-04', dayLabel: '04 Dec (Fri - Today)', dailyJevonsIndex: 119.0, dailyAvgFare: 5770, movingAverage7d: 5538, scrapedQuotesCount: 3650, isWeekend: true }
];

// Sample Outliers Detected & Excluded by Algorithm
export const MOCK_OUTLIERS: OutlierRecord[] = [
  {
    id: 'out-504',
    flightNumber: '6E-4204',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27696,
    expectedRouteMedianFare: 5770,
    zScore: 4.2,
    iqrBounds: [3750, 8944],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-12-04 02:00:15'
  },
  {
    id: 'out-502',
    flightNumber: '6E-4202',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 19752,
    expectedRouteMedianFare: 5198,
    zScore: 4.0,
    iqrBounds: [3379, 8057],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-12-02 02:00:15'
  },
  {
    id: 'out-501',
    flightNumber: 'AI-4201',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19536,
    expectedRouteMedianFare: 5141,
    zScore: 3.9,
    iqrBounds: [3342, 7969],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-12-01 02:00:15'
  },
  {
    id: 'out-430',
    flightNumber: '6E-4130',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20414,
    expectedRouteMedianFare: 5372,
    zScore: 4.8,
    iqrBounds: [3492, 8327],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-30 02:00:15'
  },
  {
    id: 'out-429',
    flightNumber: '6E-4129',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 21763,
    expectedRouteMedianFare: 5727,
    zScore: 4.7,
    iqrBounds: [3723, 8877],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-29 02:00:15'
  },
  {
    id: 'out-428',
    flightNumber: 'AI-4128',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28368,
    expectedRouteMedianFare: 5910,
    zScore: 4.6,
    iqrBounds: [3842, 9160],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-28 02:00:15'
  },
  {
    id: 'out-427',
    flightNumber: '6E-4127',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27125,
    expectedRouteMedianFare: 5651,
    zScore: 4.5,
    iqrBounds: [3673, 8759],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-27 02:00:15'
  },
  {
    id: 'out-426',
    flightNumber: 'AI-4126',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20440,
    expectedRouteMedianFare: 5379,
    zScore: 4.4,
    iqrBounds: [3496, 8337],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-26 02:00:15'
  },
  {
    id: 'out-425',
    flightNumber: '6E-4125',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 20155,
    expectedRouteMedianFare: 5304,
    zScore: 4.3,
    iqrBounds: [3448, 8221],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-25 02:00:15'
  },
  {
    id: 'out-424',
    flightNumber: 'AI-4124',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19939,
    expectedRouteMedianFare: 5247,
    zScore: 4.2,
    iqrBounds: [3411, 8133],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-24 02:00:15'
  },
  {
    id: 'out-423',
    flightNumber: '6E-4123',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20410,
    expectedRouteMedianFare: 5371,
    zScore: 4.1,
    iqrBounds: [3491, 8325],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-23 02:00:15'
  },
  {
    id: 'out-422',
    flightNumber: '6E-4122',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 22393,
    expectedRouteMedianFare: 5893,
    zScore: 4.0,
    iqrBounds: [3830, 9134],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-22 02:00:15'
  },
  {
    id: 'out-421',
    flightNumber: 'AI-4121',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28771,
    expectedRouteMedianFare: 5994,
    zScore: 3.9,
    iqrBounds: [3896, 9291],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-21 02:00:15'
  },
  {
    id: 'out-420',
    flightNumber: '6E-4120',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27456,
    expectedRouteMedianFare: 5720,
    zScore: 3.8,
    iqrBounds: [3718, 8866],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-20 02:00:15'
  },
  {
    id: 'out-419',
    flightNumber: 'AI-4119',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20638,
    expectedRouteMedianFare: 5431,
    zScore: 5.7,
    iqrBounds: [3530, 8418],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-19 02:00:15'
  },
  {
    id: 'out-418',
    flightNumber: '6E-4118',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 20189,
    expectedRouteMedianFare: 5313,
    zScore: 5.6,
    iqrBounds: [3453, 8235],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-18 02:00:15'
  },
  {
    id: 'out-417',
    flightNumber: 'AI-4117',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19961,
    expectedRouteMedianFare: 5253,
    zScore: 5.5,
    iqrBounds: [3414, 8142],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-17 02:00:15'
  },
  {
    id: 'out-416',
    flightNumber: '6E-4116',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20079,
    expectedRouteMedianFare: 5284,
    zScore: 5.4,
    iqrBounds: [3435, 8190],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-16 02:00:15'
  },
  {
    id: 'out-415',
    flightNumber: '6E-4115',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 21945,
    expectedRouteMedianFare: 5775,
    zScore: 5.3,
    iqrBounds: [3754, 8951],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-15 02:00:15'
  },
  {
    id: 'out-414',
    flightNumber: 'AI-4114',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28027,
    expectedRouteMedianFare: 5839,
    zScore: 5.2,
    iqrBounds: [3795, 9050],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-14 02:00:15'
  },
  {
    id: 'out-413',
    flightNumber: '6E-4113',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27240,
    expectedRouteMedianFare: 5675,
    zScore: 5.1,
    iqrBounds: [3689, 8796],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-13 02:00:15'
  },
  {
    id: 'out-412',
    flightNumber: 'AI-4112',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20281,
    expectedRouteMedianFare: 5337,
    zScore: 5.0,
    iqrBounds: [3469, 8272],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-12 02:00:15'
  },
  {
    id: 'out-411',
    flightNumber: '6E-4111',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 19920,
    expectedRouteMedianFare: 5242,
    zScore: 4.9,
    iqrBounds: [3407, 8125],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-11 02:00:15'
  },
  {
    id: 'out-410',
    flightNumber: 'AI-4110',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19631,
    expectedRouteMedianFare: 5166,
    zScore: 4.8,
    iqrBounds: [3358, 8007],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-10 02:00:15'
  },
  {
    id: 'out-409',
    flightNumber: '6E-4109',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20064,
    expectedRouteMedianFare: 5280,
    zScore: 4.7,
    iqrBounds: [3432, 8184],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-09 02:00:15'
  },
  {
    id: 'out-408',
    flightNumber: '6E-4108',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 22401,
    expectedRouteMedianFare: 5895,
    zScore: 4.6,
    iqrBounds: [3832, 9137],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-08 02:00:15'
  },
  {
    id: 'out-407',
    flightNumber: 'AI-4107',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28454,
    expectedRouteMedianFare: 5928,
    zScore: 4.5,
    iqrBounds: [3853, 9188],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-07 02:00:15'
  },
  {
    id: 'out-406',
    flightNumber: '6E-4106',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27624,
    expectedRouteMedianFare: 5755,
    zScore: 4.4,
    iqrBounds: [3741, 8920],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-06 02:00:15'
  },
  {
    id: 'out-405',
    flightNumber: 'AI-4105',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20231,
    expectedRouteMedianFare: 5324,
    zScore: 4.3,
    iqrBounds: [3461, 8252],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-05 02:00:15'
  },
  {
    id: 'out-404',
    flightNumber: '6E-4104',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 20094,
    expectedRouteMedianFare: 5288,
    zScore: 4.2,
    iqrBounds: [3437, 8196],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-04 02:00:15'
  },
  {
    id: 'out-403',
    flightNumber: 'AI-4103',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19505,
    expectedRouteMedianFare: 5133,
    zScore: 4.1,
    iqrBounds: [3336, 7956],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-03 02:00:15'
  },
  {
    id: 'out-402',
    flightNumber: '6E-4102',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20296,
    expectedRouteMedianFare: 5341,
    zScore: 4.0,
    iqrBounds: [3472, 8279],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-02 02:00:15'
  },
  {
    id: 'out-401',
    flightNumber: '6E-4101',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 22234,
    expectedRouteMedianFare: 5851,
    zScore: 3.9,
    iqrBounds: [3803, 9069],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-11-01 02:00:15'
  },
  {
    id: 'out-331',
    flightNumber: 'AI-4031',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28234,
    expectedRouteMedianFare: 5882,
    zScore: 4.9,
    iqrBounds: [3823, 9117],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-31 02:00:15'
  },
  {
    id: 'out-330',
    flightNumber: '6E-4030',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27542,
    expectedRouteMedianFare: 5738,
    zScore: 4.8,
    iqrBounds: [3730, 8894],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-30 02:00:15'
  },
  {
    id: 'out-329',
    flightNumber: 'AI-4029',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20478,
    expectedRouteMedianFare: 5389,
    zScore: 4.7,
    iqrBounds: [3503, 8353],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-29 02:00:15'
  },
  {
    id: 'out-328',
    flightNumber: '6E-4028',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 20231,
    expectedRouteMedianFare: 5324,
    zScore: 4.6,
    iqrBounds: [3461, 8252],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-28 02:00:15'
  },
  {
    id: 'out-327',
    flightNumber: 'AI-4027',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19543,
    expectedRouteMedianFare: 5143,
    zScore: 4.5,
    iqrBounds: [3343, 7972],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-27 02:00:15'
  },
  {
    id: 'out-326',
    flightNumber: '6E-4026',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20022,
    expectedRouteMedianFare: 5269,
    zScore: 4.4,
    iqrBounds: [3425, 8167],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-26 02:00:15'
  },
  {
    id: 'out-325',
    flightNumber: '6E-4025',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 22029,
    expectedRouteMedianFare: 5797,
    zScore: 4.3,
    iqrBounds: [3768, 8985],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-25 02:00:15'
  },
  {
    id: 'out-324',
    flightNumber: 'AI-4024',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28474,
    expectedRouteMedianFare: 5932,
    zScore: 4.2,
    iqrBounds: [3856, 9195],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-24 02:00:15'
  },
  {
    id: 'out-323',
    flightNumber: '6E-4023',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27302,
    expectedRouteMedianFare: 5688,
    zScore: 4.1,
    iqrBounds: [3697, 8816],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-23 02:00:15'
  },
  {
    id: 'out-322',
    flightNumber: 'AI-4022',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20566,
    expectedRouteMedianFare: 5412,
    zScore: 4.0,
    iqrBounds: [3518, 8389],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-22 02:00:15'
  },
  {
    id: 'out-321',
    flightNumber: '6E-4021',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 19980,
    expectedRouteMedianFare: 5258,
    zScore: 3.9,
    iqrBounds: [3418, 8150],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-21 02:00:15'
  },
  {
    id: 'out-320',
    flightNumber: 'AI-4020',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19912,
    expectedRouteMedianFare: 5240,
    zScore: 3.8,
    iqrBounds: [3406, 8122],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-20 02:00:15'
  },
  {
    id: 'out-319',
    flightNumber: '6E-4019',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20307,
    expectedRouteMedianFare: 5344,
    zScore: 5.7,
    iqrBounds: [3474, 8283],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-19 02:00:15'
  },
  {
    id: 'out-318',
    flightNumber: '6E-4018',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 22314,
    expectedRouteMedianFare: 5872,
    zScore: 5.6,
    iqrBounds: [3817, 9102],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-18 02:00:15'
  },
  {
    id: 'out-317',
    flightNumber: 'AI-4017',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28214,
    expectedRouteMedianFare: 5878,
    zScore: 5.5,
    iqrBounds: [3821, 9111],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-17 02:00:15'
  },
  {
    id: 'out-316',
    flightNumber: '6E-4016',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27202,
    expectedRouteMedianFare: 5667,
    zScore: 5.4,
    iqrBounds: [3684, 8784],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-16 02:00:15'
  },
  {
    id: 'out-315',
    flightNumber: 'AI-4015',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20710,
    expectedRouteMedianFare: 5450,
    zScore: 5.3,
    iqrBounds: [3542, 8448],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-15 02:00:15'
  },
  {
    id: 'out-314',
    flightNumber: '6E-4014',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 20087,
    expectedRouteMedianFare: 5286,
    zScore: 5.2,
    iqrBounds: [3436, 8193],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-14 02:00:15'
  },
  {
    id: 'out-313',
    flightNumber: 'AI-4013',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19813,
    expectedRouteMedianFare: 5214,
    zScore: 5.1,
    iqrBounds: [3389, 8082],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-13 02:00:15'
  },
  {
    id: 'out-312',
    flightNumber: '6E-4012',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20197,
    expectedRouteMedianFare: 5315,
    zScore: 5.0,
    iqrBounds: [3455, 8238],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-12 02:00:15'
  },
  {
    id: 'out-311',
    flightNumber: '6E-4011',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 22074,
    expectedRouteMedianFare: 5809,
    zScore: 4.9,
    iqrBounds: [3776, 9004],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-11 02:00:15'
  },
  {
    id: 'out-310',
    flightNumber: 'AI-4010',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 28272,
    expectedRouteMedianFare: 5890,
    zScore: 4.8,
    iqrBounds: [3828, 9130],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-10 02:00:15'
  },
  {
    id: 'out-309',
    flightNumber: '6E-4009',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27643,
    expectedRouteMedianFare: 5759,
    zScore: 4.7,
    iqrBounds: [3743, 8926],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-09 02:00:15'
  },
  {
    id: 'out-308',
    flightNumber: 'AI-4008',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20330,
    expectedRouteMedianFare: 5350,
    zScore: 4.6,
    iqrBounds: [3478, 8292],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-08 02:00:15'
  },
  {
    id: 'out-307',
    flightNumber: '6E-4007',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 19790,
    expectedRouteMedianFare: 5208,
    zScore: 4.5,
    iqrBounds: [3385, 8072],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-07 02:00:15'
  },
  {
    id: 'out-306',
    flightNumber: 'AI-4006',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19745,
    expectedRouteMedianFare: 5196,
    zScore: 4.4,
    iqrBounds: [3377, 8054],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-06 02:00:15'
  },
  {
    id: 'out-305',
    flightNumber: '6E-4005',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 20121,
    expectedRouteMedianFare: 5295,
    zScore: 4.3,
    iqrBounds: [3442, 8207],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-05 02:00:15'
  },
  {
    id: 'out-304',
    flightNumber: '6E-4004',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 21861,
    expectedRouteMedianFare: 5753,
    zScore: 4.2,
    iqrBounds: [3739, 8917],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-04 02:00:15'
  },
  {
    id: 'out-303',
    flightNumber: 'AI-4003',
    corridor: 'BOM ↔ BLR',
    airline: 'Air India',
    observedFare: 27998,
    expectedRouteMedianFare: 5833,
    zScore: 4.1,
    iqrBounds: [3791, 9041],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-03 02:00:15'
  },
  {
    id: 'out-302',
    flightNumber: '6E-4002',
    corridor: 'BLR ↔ DEL',
    airline: 'IndiGo',
    observedFare: 27226,
    expectedRouteMedianFare: 5672,
    zScore: 4.0,
    iqrBounds: [3687, 8792],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-02 02:00:15'
  },
  {
    id: 'out-301',
    flightNumber: 'AI-4001',
    corridor: 'DEL ↔ BOM',
    airline: 'Air India',
    observedFare: 20296,
    expectedRouteMedianFare: 5341,
    zScore: 3.9,
    iqrBounds: [3472, 8279],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-10-01 02:00:15'
  },
  {
    id: 'out-230',
    flightNumber: '6E-3930',
    corridor: 'BOM ↔ BLR',
    airline: 'IndiGo',
    observedFare: 19927,
    expectedRouteMedianFare: 5244,
    zScore: 4.8,
    iqrBounds: [3409, 8128],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-09-30 02:00:15'
  },
  {
    id: 'out-229',
    flightNumber: 'AI-3929',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 19680,
    expectedRouteMedianFare: 5179,
    zScore: 4.7,
    iqrBounds: [3366, 8027],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-09-29 02:00:15'
  },
  {
    id: 'out-110',
    flightNumber: '6E-5091',
    corridor: 'DEL ↔ BLR',
    airline: 'IndiGo',
    observedFare: 26800,
    expectedRouteMedianFare: 5250,
    zScore: 5.18,
    iqrBounds: [3300, 7900],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-09-22 02:00:25'
  },
  {
    id: 'out-109',
    flightNumber: '6E-6182',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 27400,
    expectedRouteMedianFare: 5389,
    zScore: 5.24,
    iqrBounds: [3400, 8100],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-09-21 02:00:18'
  },
  {
    id: 'out-108',
    flightNumber: 'AI-684',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 39500,
    expectedRouteMedianFare: 5830,
    zScore: 6.32,
    iqrBounds: [3600, 8800],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'FIRST_CLASS_ANOMALY',
    timestamp: '2026-09-20 02:00:14'
  },
  {
    id: 'out-107',
    flightNumber: 'SG-8192',
    corridor: 'DEL ↔ BOM',
    airline: 'SpiceJet',
    observedFare: 28900,
    expectedRouteMedianFare: 5920,
    zScore: 5.45,
    iqrBounds: [3700, 9100],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'FLEXI_SURGE_PRICING',
    timestamp: '2026-09-19 02:00:22'
  },
  {
    id: 'out-106',
    flightNumber: 'QP-1405',
    corridor: 'BOM ↔ BLR',
    airline: 'Akasa Air',
    observedFare: 1250,
    expectedRouteMedianFare: 5740,
    zScore: -3.42,
    iqrBounds: [3500, 8500],
    action: 'ADJUSTED',
    reason: 'PROMOTIONAL_DISCOUNT',
    timestamp: '2026-09-18 02:00:11'
  },
  {
    id: 'out-105',
    flightNumber: '6E-5012',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 26800,
    expectedRouteMedianFare: 5350,
    zScore: 5.12,
    iqrBounds: [3300, 8000],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-09-17 02:00:15'
  },
  {
    id: 'out-101',
    flightNumber: '6E-2041',
    corridor: 'DEL ↔ BOM',
    airline: 'IndiGo',
    observedFare: 24500,
    expectedRouteMedianFare: 5200,
    zScore: 4.82,
    iqrBounds: [3200, 7800],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'LAST_MINUTE_SCALPING',
    timestamp: '2026-09-16 18:45:12'
  },
  {
    id: 'out-102',
    flightNumber: 'AI-805',
    corridor: 'BLR ↔ DEL',
    airline: 'Air India',
    observedFare: 38900,
    expectedRouteMedianFare: 5400,
    zScore: 6.15,
    iqrBounds: [3400, 8100],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'FIRST_CLASS_ANOMALY',
    timestamp: '2026-09-15 17:30:05'
  },
  {
    id: 'out-103',
    flightNumber: 'QP-1302',
    corridor: 'BOM ↔ BLR',
    airline: 'Akasa Air',
    observedFare: 1450,
    expectedRouteMedianFare: 4100,
    zScore: -3.21,
    iqrBounds: [2800, 6200],
    action: 'ADJUSTED',
    reason: 'PROMOTIONAL_DISCOUNT',
    timestamp: '2026-09-14 16:10:44'
  },
  {
    id: 'out-104',
    flightNumber: 'SG-8191',
    corridor: 'CCU ↔ DEL',
    airline: 'SpiceJet',
    observedFare: 19800,
    expectedRouteMedianFare: 5600,
    zScore: 3.75,
    iqrBounds: [3600, 8400],
    action: 'EXCLUDED_FROM_INDEX',
    reason: 'FLEXI_SURGE_PRICING',
    timestamp: '2026-09-13 15:22:00'
  }
];

// Helper to generate simulated live scraped flights across Indian routes
export const generateLiveScrapedFares = (): FlightFare[] => {
  const airlines: { code: AirlineCode; name: string }[] = [
    { code: 'INDIGO', name: 'IndiGo' },
    { code: 'AIR_INDIA', name: 'Air India' },
    { code: 'AKASA', name: 'Akasa Air' },
    { code: 'SPICEJET', name: 'SpiceJet' }
  ];

  const sources: ScrapingSource[] = ['INDIGO_DIRECT', 'AIR_INDIA_DIRECT', 'MAKEMYTRIP', 'EASEMYTRIP', 'YATRA'];
  const horizons: LeadTimeHorizon[] = ['1d', '7d', '14d', '30d', '45d'];

  const results: FlightFare[] = [];

  const now = new Date();
  const dayOfWeek = now.getDay(); // 0: Sun, 1: Mon, 2: Tue, 3: Wed, 4: Thu, 5: Fri, 6: Sat

  // Real-world dynamic Day-of-Week elasticity multiplier:
  // Tuesday/Wednesday: lower business/leisure demand (-2.5% to -1.5% discount)
  // Friday/Saturday/Sunday: peak weekend surge (+4% to +6.5%)
  const dayElasticityMap: Record<number, number> = {
    0: 1.055, // Sunday peak returns
    1: 1.015, // Monday morning business rush
    2: 0.985, // Tuesday midweek discount trough
    3: 0.990, // Wednesday midweek discount
    4: 1.010, // Thursday weekend prep
    5: 1.050, // Friday weekend outbound spike
    6: 1.065  // Saturday prime leisure surge
  };
  const dowMult = dayElasticityMap[dayOfWeek] ?? 1.0;

  // Intraday high-frequency jitter (±1.5%) so every scrape run produces unique, live data
  const intradayJitter = 1.0 + (Math.sin(now.getTime() / 60000) * 0.012) + ((Math.random() - 0.5) * 0.018);
  const liveBaseMultiplier = 1.088 * dowMult * intradayJitter;

  MOCK_ROUTE_WEIGHTS.forEach((route, rIdx) => {
    horizons.forEach(horizon => {
      // Realistic advance-purchase lead time multipliers (1d last-minute to 45d advance)
      const horizonMultiplier = 
        horizon === '1d' ? 1.18 :
        horizon === '7d' ? 1.08 :
        (horizon === '14d' || horizon === '15d') ? 1.01 :
        horizon === '30d' ? 0.94 : 0.89;

      airlines.forEach((air, aIdx) => {
        // Intentional surge pricing outlier on 1d horizon for first route to demonstrate IQR algorithm
        const isSurgeOutlier = (horizon === '1d' && rIdx === 0 && aIdx === 0);

        // Dynamic market price incorporating base inflation, day elasticity, lead time, and route variance
        const targetTotal = isSurgeOutlier
          ? Math.round(route.baseYearPrice * 4.2)
          : Math.round(route.baseYearPrice * liveBaseMultiplier * horizonMultiplier * (0.97 + Math.random() * 0.06));

        // Deconstruct total price into realistic components backwards (Base ~78%, Fuel ~14%, UDF/PSF ~4%, GST ~4%)
        const base = Math.round(targetTotal * 0.78);
        const fuel = Math.round(targetTotal * 0.14);
        const udf = Math.round(targetTotal * 0.04);
        const gst = targetTotal - base - fuel - udf;
        const total = targetTotal;

        const nowTs = new Date().toISOString().replace('T', ' ').substring(0, 19);

        results.push({
          id: `fare-${rIdx}-${horizon}-${aIdx}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          flightNumber: `${air.code === 'INDIGO' ? '6E' : air.code === 'AIR_INDIA' ? 'AI' : air.code === 'AKASA' ? 'QP' : 'SG'}-${1000 + Math.floor(Math.random() * 8999)}`,
          airline: air.code,
          airlineName: air.name,
          origin: route.origin,
          originName: route.corridorName.split('↔')[0].trim(),
          destination: route.destination,
          destinationName: route.corridorName.split('↔')[1].trim(),
          corridor: route.corridorId,
          departureDate: new Date(Date.now() + (horizon === '1d' ? 86400000 : horizon === '7d' ? 7*86400000 : (horizon === '14d' || horizon === '15d') ? 14*86400000 : horizon === '30d' ? 30*86400000 : 45*86400000)).toISOString().split('T')[0],
          scrapingTimestamp: nowTs,
          leadTimeHorizon: horizon,
          baseFare: base,
          fuelSurcharge: fuel,
          airportUserFee: udf,
          gstAndTaxes: gst,
          totalFare: total,
          source: sources[Math.floor(Math.random() * sources.length)],
          cabinClass: 'ECONOMY',
          isRefundable: Math.random() > 0.6,
          seatAvailability: Math.floor(Math.random() * 18) + 2
        });
      });
    });
  });
  return results;
};
