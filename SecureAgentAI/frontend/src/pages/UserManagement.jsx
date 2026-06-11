import { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, Card, CardContent, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, Button, Avatar,
  Alert, CircularProgress, Dialog, DialogTitle, DialogContent,
  DialogActions, Stack
} from '@mui/material'
import { Refresh, Delete, People } from '@mui/icons-material'
import { userService } from '../services/services'
import { useAuth } from '../context/AuthContext'

export default function UserManagement() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteId, setDeleteId] = useState(null)
  const [error, setError] = useState('')
  const { user: currentUser } = useAuth()

  const load = () => {
    setLoading(true)
    userService.getAll()
      .then(({ data }) => setUsers(data))
      .catch(() => setError('Failed to load users'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleDelete = async () => {
    try {
      await userService.delete(deleteId)
      setDeleteId(null)
      load()
    } catch {
      setError('Failed to delete user')
    }
  }

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>User Management</Typography>
          <Typography variant="body2" color="text.secondary">Manage platform users and roles</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Refresh />} onClick={load}>Refresh</Button>
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={2} mb={3}>
        {['ADMIN', 'ANALYST'].map(role => (
          <Grid item xs={6} sm={3} key={role}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" fontWeight={700} color="primary.main">
                  {users.filter(u => u.role === role).length}
                </Typography>
                <Typography variant="caption" color="text.secondary">{role}s</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent>
          {loading ? <CircularProgress size={28} /> : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    {['User', 'Username', 'Email', 'Role', 'Actions'].map(h => (
                      <TableCell key={h} sx={{ color: 'text.secondary', fontWeight: 600 }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map(u => (
                    <TableRow key={u.id} hover>
                      <TableCell>
                        <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, fontSize: 13 }}>
                          {u.username[0].toUpperCase()}
                        </Avatar>
                      </TableCell>
                      <TableCell fontWeight={500}>{u.username}</TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>{u.email}</TableCell>
                      <TableCell>
                        <Chip label={u.role} size="small" color={u.role === 'ADMIN' ? 'primary' : 'default'} variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Button size="small" color="error" startIcon={<Delete />}
                          disabled={u.username === currentUser?.username}
                          onClick={() => setDeleteId(u.id)}>
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this user?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
