import { useState, useEffect } from 'react'
import { Grid, Typography, Box, CircularProgress, Alert } from '@mui/material'
import {
  Security, Warning, CheckCircle, BugReport,
  TrendingUp, Assessment
} from '@mui/icons-material'
import { BarChart } from '@mui/x-charts/BarChart'
import { PieChart } from '@mui/x-charts/PieChart'
import StatCard from '../components/StatCard'
import { dashboardService } from '../services/services'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    dashboardService.getStats()
      .then(({ data }) => setStats(data))
      .catch(() => setError('Failed to load dashboard stats'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Box display="flex" justifyContent="center" mt={8}><CircularProgress /></Box>
  if (error) return <Alert severity="error">{error}</Alert>

  const riskData = [
    { id: 0, value: stats.criticalThreats, label: 'Critical', color: '#ff1744' },
    { id: 1, value: stats.highThreats, label: 'High', color: '#ff9100' },
    { id: 2, value: stats.mediumThreats, label: 'Medium', color: '#ffea00' },
    { id: 3, value: stats.lowThreats, label: 'Low', color: '#00e676' },
  ]

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} mb={1}>Security Overview</Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Real-time threat intelligence and risk monitoring
      </Typography>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Total Threats" value={stats.totalThreats} icon={<Security />} color="primary.main" subtitle="All time detected" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Active Threats" value={stats.activeThreats} icon={<Warning />} color="error.main" subtitle="Require attention" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Mitigated" value={stats.mitigatedThreats} icon={<CheckCircle />} color="success.main" subtitle="Successfully resolved" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Critical Threats" value={stats.criticalThreats} icon={<BugReport />} color="error.main" subtitle="Score ≥ 80" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Security Logs" value={stats.totalLogs} icon={<TrendingUp />} color="warning.main" subtitle="Total events logged" />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard title="Avg Risk Score" value={stats.averageRiskScore?.toFixed(1)} icon={<Assessment />} color="secondary.main" subtitle="Overall risk posture" />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={7}>
          <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 2, border: '1px solid rgba(0,229,255,0.1)' }}>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>Threat Distribution by Risk Level</Typography>
            <BarChart
              height={260}
              series={[{ data: [stats.criticalThreats, stats.highThreats, stats.mediumThreats, stats.lowThreats],
                color: '#00e5ff', label: 'Threats' }]}
              xAxis={[{ data: ['Critical', 'High', 'Medium', 'Low'], scaleType: 'band' }]}
              sx={{ '& .MuiChartsAxis-tickLabel': { fill: '#90a4ae' } }}
            />
          </Box>
        </Grid>
        <Grid item xs={12} md={5}>
          <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 2, border: '1px solid rgba(0,229,255,0.1)' }}>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>Risk Score Breakdown</Typography>
            <PieChart
              height={260}
              series={[{ data: riskData, innerRadius: 60, paddingAngle: 3, cornerRadius: 4 }]}
              sx={{ '& .MuiChartsLegend-label': { fill: '#90a4ae', fontSize: 12 } }}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}
