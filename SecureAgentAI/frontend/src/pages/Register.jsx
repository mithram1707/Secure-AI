import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Box, Card, CardContent, TextField, Button, Typography,
  Alert, CircularProgress, MenuItem
} from '@mui/material'
import { Shield } from '@mui/icons-material'
import { authService } from '../services/services'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'ANALYST' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await authService.register(form)
      login(data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      bgcolor: 'background.default', backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(0,229,255,0.05) 0%, transparent 70%)' }}>
      <Card sx={{ width: '100%', maxWidth: 420, mx: 2 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <Shield sx={{ color: 'primary.main', fontSize: 36 }} />
            <Typography variant="h5" fontWeight={700} color="primary.main">Create Account</Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Username" fullWidth required value={form.username} onChange={set('username')} />
            <TextField label="Email" type="email" fullWidth required value={form.email} onChange={set('email')} />
            <TextField label="Password" type="password" fullWidth required value={form.password} onChange={set('password')} />
            <TextField select label="Role" fullWidth value={form.role} onChange={set('role')}>
              <MenuItem value="ANALYST">Analyst</MenuItem>
              <MenuItem value="ADMIN">Admin</MenuItem>
            </TextField>
            <Button type="submit" variant="contained" size="large" disabled={loading}
              sx={{ mt: 1, background: 'linear-gradient(45deg, #00b8d4, #00e5ff)' }}>
              {loading ? <CircularProgress size={24} /> : 'Register'}
            </Button>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: 'center' }}>
            Have an account?{' '}
            <Typography component={Link} to="/login" variant="body2" color="primary.main" sx={{ textDecoration: 'none', fontWeight: 600 }}>
              Sign In
            </Typography>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
