import { useState, useEffect, useCallback } from 'react'
import {
  Box, Typography, Grid, Card, CardContent, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip, Button,
  Alert, CircularProgress, TextField, MenuItem, Stack
} from '@mui/material'
import { Refresh, PlayArrow, Search } from '@mui/icons-material'
import { threatService } from '../services/services'

const SEVERITY_COLORS = { LOW: 'success', MEDIUM: 'warning', HIGH: 'error', CRITICAL: 'error' }
const STATUS_COLORS = { ACTIVE: 'error', MITIGATED: 'success', INVESTIGATING: 'warning', CLOSED: 'default' }

export default function ThreatMonitoring() {
  const [threats, setThreats] = useState([])
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [simulating, setSimulating] = useState(false)
  const [filter, setFilter] = useState('ALL')
  const [error, setError] = useState('')

  const loadData = useCallback(async () => {
    setLoading(true)
    try {
      const [tRes, lRes] = await Promise.all([threatService.getAll(), threatService.getLogs()])
      setThreats(tRes.data)
      setLogs(lRes.data)
    } catch {
      setError('Failed to load threat data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadData() }, [loadData])

  const handleSimulate = async () => {
    setSimulating(true)
    try {
      await threatService.simulate()
      await loadData()
    } finally {
      setSimulating(false)
    }
  }

  const filtered = filter === 'ALL' ? threats : threats.filter(t => t.status === filter)

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Threat Monitoring</Typography>
          <Typography variant="body2" color="text.secondary">Real-time network threat detection</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<PlayArrow />} onClick={handleSimulate} disabled={simulating}>
            {simulating ? 'Simulating...' : 'Simulate Logs'}
          </Button>
          <Button variant="outlined" startIcon={<Refresh />} onClick={loadData}>Refresh</Button>
        </Stack>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={2} mb={3}>
        {['ACTIVE', 'MITIGATED', 'INVESTIGATING', 'CLOSED'].map(status => (
          <Grid item xs={6} sm={3} key={status}>
            <Card sx={{ cursor: 'pointer', border: filter === status ? '1px solid #00e5ff' : undefined }}
              onClick={() => setFilter(filter === status ? 'ALL' : status)}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h5" fontWeight={700} color={SEVERITY_COLORS[status] + '.main'}>
                  {threats.filter(t => t.status === status).length}
                </Typography>
                <Typography variant="caption" color="text.secondary">{status}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="subtitle1" fontWeight={600}>
              Threats ({filtered.length})
            </Typography>
            <TextField select size="small" value={filter} onChange={e => setFilter(e.target.value)} sx={{ minWidth: 130 }}>
              {['ALL', 'ACTIVE', 'MITIGATED', 'INVESTIGATING', 'CLOSED'].map(s => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </TextField>
          </Stack>
          {loading ? <CircularProgress size={28} /> : (
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {['Threat', 'Source IP', 'Attack Type', 'Risk Score', 'Risk Level', 'Status', 'Detected'].map(h => (
                      <TableCell key={h} sx={{ color: 'text.secondary', fontWeight: 600, fontSize: 12 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.map(t => (
                    <TableRow key={t.id} hover>
                      <TableCell>{t.threatName}</TableCell>
                      <TableCell sx={{ fontFamily: 'monospace', color: 'primary.main' }}>{t.sourceIp}</TableCell>
                      <TableCell>{t.attackType}</TableCell>
                      <TableCell fontWeight={700}>{t.riskScore}</TableCell>
                      <TableCell>
                        <Chip label={t.riskLevel} size="small" color={SEVERITY_COLORS[t.riskLevel] || 'default'} />
                      </TableCell>
                      <TableCell>
                        <Chip label={t.status} size="small" color={STATUS_COLORS[t.status] || 'default'} variant="outlined" />
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary', fontSize: 12 }}>
                        {t.createdAt ? new Date(t.createdAt).toLocaleString() : '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ color: 'text.secondary', py: 4 }}>
                        No threats found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600} mb={2}>Recent Security Logs</Typography>
          <TableContainer sx={{ maxHeight: 300 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  {['Timestamp', 'Source IP', 'Event Type', 'Severity', 'Details'].map(h => (
                    <TableCell key={h} sx={{ color: 'text.secondary', fontWeight: 600, fontSize: 12, bgcolor: 'background.paper' }}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {logs.map(l => (
                  <TableRow key={l.id} hover>
                    <TableCell sx={{ fontSize: 12 }}>{new Date(l.timestamp).toLocaleString()}</TableCell>
                    <TableCell sx={{ fontFamily: 'monospace', color: 'primary.main', fontSize: 12 }}>{l.sourceIp}</TableCell>
                    <TableCell><Chip label={l.eventType} size="small" variant="outlined" sx={{ fontSize: 10 }} /></TableCell>
                    <TableCell>
                      <Chip label={l.severity} size="small" color={SEVERITY_COLORS[l.severity] || 'default'} sx={{ fontSize: 10 }} />
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: 12 }}>{l.details || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  )
}
