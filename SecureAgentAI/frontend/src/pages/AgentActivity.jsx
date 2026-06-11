import { useState } from 'react'
import {
  Box, Typography, Grid, Card, CardContent, TextField, Button, MenuItem,
  Chip, Alert, CircularProgress, Stack, Divider, List, ListItem, ListItemText
} from '@mui/material'
import {
  MonitorHeart, Search, Assessment, Security, Description, PlayArrow
} from '@mui/icons-material'
import { agentService } from '../services/services'

const AGENTS = [
  { key: 'monitor', label: 'Monitoring Agent', icon: <MonitorHeart />, color: '#00e5ff', desc: 'Analyze logs and detect anomalies' },
  { key: 'investigate', label: 'Investigation Agent', icon: <Search />, color: '#00e676', desc: 'Correlate logs and identify attack patterns' },
  { key: 'risk', label: 'Risk Assessment Agent', icon: <Assessment />, color: '#ff9100', desc: 'Calculate risk score and level' },
  { key: 'respond', label: 'Response Agent', icon: <Security />, color: '#ff1744', desc: 'Block IPs, mitigate threats, trigger alerts' },
  { key: 'report', label: 'Reporting Agent', icon: <Description />, color: '#9c27b0', desc: 'Generate security incident reports' },
]

export default function AgentActivity() {
  const [form, setForm] = useState({ sourceIp: '192.168.1.100', eventType: 'BRUTE_FORCE', failedAttempts: 8, details: 'Multiple login failures detected' })
  const [results, setResults] = useState({})
  const [loading, setLoading] = useState({})
  const [runAll, setRunAll] = useState(false)

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const runAgent = async (key) => {
    setLoading(prev => ({ ...prev, [key]: true }))
    try {
      const fn = { monitor: agentService.monitor, investigate: agentService.investigate,
        risk: agentService.assessRisk, respond: agentService.respond, report: agentService.report }[key]
      const { data } = await fn(form)
      setResults(prev => ({ ...prev, [key]: data }))
    } catch (err) {
      setResults(prev => ({ ...prev, [key]: { error: err.response?.data?.error || 'Agent failed' } }))
    } finally {
      setLoading(prev => ({ ...prev, [key]: false }))
    }
  }

  const runAllAgents = async () => {
    setRunAll(true)
    for (const agent of AGENTS) await runAgent(agent.key)
    setRunAll(false)
  }

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>AI Agent Activity</Typography>
          <Typography variant="body2" color="text.secondary">Run AI agents to analyze and respond to threats</Typography>
        </Box>
        <Button variant="contained" startIcon={<PlayArrow />} onClick={runAllAgents} disabled={runAll}
          sx={{ background: 'linear-gradient(45deg, #00b8d4, #00e5ff)' }}>
          {runAll ? 'Running All...' : 'Run All Agents'}
        </Button>
      </Stack>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary" mb={2}>Agent Input Parameters</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3}>
              <TextField label="Source IP" fullWidth size="small" value={form.sourceIp} onChange={set('sourceIp')} />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField select label="Event Type" fullWidth size="small" value={form.eventType} onChange={set('eventType')}>
                {['FAILED_LOGIN','SUSPICIOUS_ACTIVITY','BRUTE_FORCE','PORT_SCAN','SQL_INJECTION'].map(t => (
                  <MenuItem key={t} value={t}>{t}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="Failed Attempts" type="number" fullWidth size="small"
                value={form.failedAttempts} onChange={set('failedAttempts')} />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="Details" fullWidth size="small" value={form.details} onChange={set('details')} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {AGENTS.map(({ key, label, icon, color, desc }) => {
          const result = results[key]
          const isLoading = loading[key]
          return (
            <Grid item xs={12} md={6} key={key}>
              <Card sx={{ height: '100%', borderColor: result ? color + '33' : undefined }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box sx={{ color, fontSize: 28 }}>{icon}</Box>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={600}>{label}</Typography>
                        <Typography variant="caption" color="text.secondary">{desc}</Typography>
                      </Box>
                    </Stack>
                    <Button size="small" variant="outlined" onClick={() => runAgent(key)} disabled={isLoading}
                      sx={{ borderColor: color, color, flexShrink: 0 }}>
                      {isLoading ? <CircularProgress size={16} /> : 'Run'}
                    </Button>
                  </Stack>

                  {result && !result.error && (
                    <Box>
                      <Divider sx={{ mb: 1.5, borderColor: 'rgba(255,255,255,0.05)' }} />
                      <Stack direction="row" spacing={1} mb={1.5}>
                        <Chip label={result.status} size="small" sx={{ bgcolor: color + '22', color }} />
                        <Typography variant="caption" color="text.secondary" sx={{ alignSelf: 'center' }}>
                          {result.result}
                        </Typography>
                      </Stack>
                      {result.data && (
                        <Box sx={{ bgcolor: 'rgba(0,0,0,0.3)', borderRadius: 1, p: 1.5, maxHeight: 180, overflow: 'auto' }}>
                          <List dense disablePadding>
                            {Object.entries(result.data).map(([k, v]) => (
                              <ListItem key={k} disablePadding sx={{ py: 0.25 }}>
                                <ListItemText
                                  primary={
                                    <Stack direction="row" spacing={1}>
                                      <Typography variant="caption" color="text.secondary" sx={{ minWidth: 130 }}>{k}:</Typography>
                                      <Typography variant="caption" color="text.primary" sx={{ wordBreak: 'break-all' }}>
                                        {typeof v === 'object' ? JSON.stringify(v) : String(v)}
                                      </Typography>
                                    </Stack>
                                  }
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                      )}
                    </Box>
                  )}
                  {result?.error && <Alert severity="error" sx={{ mt: 1 }}>{result.error}</Alert>}
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>
    </Box>
  )
}
