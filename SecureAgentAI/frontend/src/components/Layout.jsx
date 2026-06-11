import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem,
  ListItemIcon, ListItemText, IconButton, Avatar, Chip, Tooltip, Divider
} from '@mui/material'
import {
  Dashboard, Security, BugReport, SmartToy, People,
  Logout, Menu, Shield
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

const DRAWER_WIDTH = 240

const navItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
  { label: 'Threat Monitoring', icon: <Security />, path: '/threats' },
  { label: 'Incident Reports', icon: <BugReport />, path: '/reports' },
  { label: 'AI Agent Activity', icon: <SmartToy />, path: '/agents' },
  { label: 'User Management', icon: <People />, path: '/users', adminOnly: true },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const items = navItems.filter(i => !i.adminOnly || user?.role === 'ADMIN')

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Shield sx={{ color: 'primary.main', fontSize: 32 }} />
        <Box>
          <Typography variant="subtitle1" fontWeight={700} color="primary.main">SecureAgent</Typography>
          <Typography variant="caption" color="text.secondary">AI Platform</Typography>
        </Box>
      </Box>
      <Divider sx={{ borderColor: 'rgba(0,229,255,0.1)' }} />
      <List sx={{ flex: 1, px: 1, mt: 1 }}>
        {items.map(({ label, icon, path }) => {
          const active = location.pathname === path
          return (
            <ListItem
              key={path}
              button
              onClick={() => navigate(path)}
              sx={{
                borderRadius: 2, mb: 0.5,
                bgcolor: active ? 'rgba(0,229,255,0.1)' : 'transparent',
                '&:hover': { bgcolor: 'rgba(0,229,255,0.07)' },
                color: active ? 'primary.main' : 'text.secondary',
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>{icon}</ListItemIcon>
              <ListItemText primary={label} primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 400 }} />
            </ListItem>
          )
        })}
      </List>
      <Divider sx={{ borderColor: 'rgba(0,229,255,0.1)' }} />
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 34, height: 34, fontSize: 14 }}>
          {user?.username?.[0]?.toUpperCase()}
        </Avatar>
        <Box flex={1}>
          <Typography variant="body2" fontWeight={600}>{user?.username}</Typography>
          <Chip label={user?.role} size="small" color="primary" variant="outlined" sx={{ height: 18, fontSize: 10 }} />
        </Box>
        <Tooltip title="Logout">
          <IconButton size="small" onClick={logout} sx={{ color: 'text.secondary' }}>
            <Logout fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="fixed" elevation={0}
        sx={{ width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` }, ml: { sm: `${DRAWER_WIDTH}px` },
          bgcolor: 'background.default', borderBottom: '1px solid rgba(0,229,255,0.1)' }}>
        <Toolbar>
          <IconButton edge="start" onClick={() => setMobileOpen(!mobileOpen)} sx={{ mr: 2, display: { sm: 'none' } }}>
            <Menu />
          </IconButton>
          <Typography variant="h6" fontWeight={600} color="text.primary">
            {navItems.find(n => n.path === location.pathname)?.label || 'SecureAgent AI'}
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: DRAWER_WIDTH }, flexShrink: { sm: 0 } }}>
        <Drawer variant="temporary" open={mobileOpen} onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH } }}>
          {drawer}
        </Drawer>
        <Drawer variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, borderRight: '1px solid rgba(0,229,255,0.1)' } }}
          open>
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` }, mt: 8 }}>
        <Outlet />
      </Box>
    </Box>
  )
}
