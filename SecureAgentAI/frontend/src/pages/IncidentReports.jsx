import { useState, useEffect } from 'react'
import {
  Box, Typography, Card, CardContent, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, CircularProgress, Alert,
  Button, Dialog, DialogTitle, DialogContent, Stack, IconButton
} from '@mui/material'
import { Refresh, OpenInNew, Close } from '@mui/icons-material'
import { reportService } from '../services/services'

export default function IncidentReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [error, setError] = useState('')

  const load = () => {
    setLoading(true)
    reportService.getAll()
      .then(({ data }) => setReports(data))
      .catch(() => setError('Failed to load reports'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handlePrint = (report) => {
    const win = window.open('', '_blank')
    win.document.write(`
      <html><head><title>${report.reportTitle}</title>
      <style>body{font-family:Arial;padding:20px;} h1{color:#00b8d4;} pre{background:#f5f5f5;padding:12px;border-radius:4px;}</style>
      </head><body>
      <h1>SecureAgent AI - Incident Report #${report.id}</h1>
      <p><strong>Title:</strong> ${report.reportTitle}</p>
      <p><strong>Severity:</strong> ${report.severity}</p>
      <p><strong>Affected Systems:</strong> ${report.affectedSystems || 'N/A'}</p>
      <p><strong>Generated:</strong> ${new Date(report.generatedAt).toLocaleString()}</p>
      <h3>Description</h3><pre>${report.description}</pre>
      </body></html>
    `)
    win.print()
  }

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Incident Reports</Typography>
          <Typography variant="body2" color="text.secondary">Security incident documentation</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Refresh />} onClick={load}>Refresh</Button>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Card>
        <CardContent>
          {loading ? <CircularProgress size={28} /> : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    {['#', 'Title', 'Severity', 'Affected Systems', 'Generated', 'Actions'].map(h => (
                      <TableCell key={h} sx={{ color: 'text.secondary', fontWeight: 600 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reports.map(r => (
                    <TableRow key={r.id} hover>
                      <TableCell>#{r.id}</TableCell>
                      <TableCell fontWeight={500}>{r.reportTitle}</TableCell>
                      <TableCell>
                        <Chip label={r.severity || 'N/A'} size="small"
                          color={r.severity === 'CRITICAL' ? 'error' : r.severity === 'HIGH' ? 'warning' : 'default'} />
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>{r.affectedSystems || 'N/A'}</TableCell>
                      <TableCell sx={{ fontSize: 12 }}>{new Date(r.generatedAt).toLocaleString()}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <Button size="small" startIcon={<OpenInNew />} onClick={() => setSelected(r)}>View</Button>
                          <Button size="small" variant="outlined" onClick={() => handlePrint(r)}>Export PDF</Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                  {reports.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ color: 'text.secondary', py: 4 }}>
                        No reports yet. Run the Reporting Agent to generate reports.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Report #{selected?.id}
          <IconButton size="small" onClick={() => setSelected(null)}><Close /></IconButton>
        </DialogTitle>
        <DialogContent>
          {selected && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="h6" color="primary.main">{selected.reportTitle}</Typography>
              <Stack direction="row" spacing={1}>
                <Chip label={selected.severity} size="small" color="error" />
                <Chip label={selected.affectedSystems} size="small" variant="outlined" />
              </Stack>
              <Typography variant="caption" color="text.secondary">
                Generated: {new Date(selected.generatedAt).toLocaleString()}
              </Typography>
              <Box sx={{ bgcolor: 'rgba(0,0,0,0.3)', borderRadius: 1, p: 2, mt: 1 }}>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: 12 }}>
                  {selected.description}
                </Typography>
              </Box>
              <Button variant="contained" fullWidth onClick={() => handlePrint(selected)}>Export as PDF</Button>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  )
}
