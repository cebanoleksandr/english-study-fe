import { useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { AppBar, IconButton, Toolbar, Typography, Box, Avatar, Menu, MenuItem, ListItemIcon } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import { authService } from '../../services/authServise';
import { useMe } from '../../reactQuery/queries/user/useMe';
import { useNavigate } from 'react-router-dom';
import LogoutPopup from '../popups/LogoutPopup';

interface HeaderProps {
  drawerWidth: number;
  handleDrawerToggle: () => void;
}

export const Header = ({ 
  drawerWidth, 
  handleDrawerToggle,
}: HeaderProps) => {
  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isLogoutPopupOpen, setIsLogoutPopupOpen] = useState(false);
  const isMenuOpen = Boolean(anchorEl);
  const { user, clearUserCache } = useMe();
  const navigate = useNavigate();

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const onOpenLogoutPopup = () => {
    handleMenuClose();
    setIsLogoutPopupOpen(true);
  };

  const handleLogoutClick = async() => {
    handleMenuClose();
    await authService.logout();
    clearUserCache();
    navigate('/auth/login');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', display: 'flex', justifyContent: 'space-between' }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        
        <Typography variant="h6" noWrap component="div">
          {t('layout.appName')}
        </Typography>

        <Box 
          onClick={handleMenuOpen}
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1.5, 
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: '8px',
            transition: 'background-color 0.2s',
            '&:hover': {
              bgcolor: 'rgba(255, 255, 255, 0.08)'
            }
          }}
        >
          <Typography variant="body2" sx={{ display: { xs: 'none', 'sm': 'block' } }}>
            {user?.email || t('layout.loading')}
          </Typography>
          <Avatar
            alt={user?.email || t('layout.userAvatar')}
            src={''}
            sx={{ width: 36, height: 36, bgcolor: 'secondary.main' }}
          >
            {user?.email?.charAt(0).toUpperCase()}
          </Avatar>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={isMenuOpen}
          onClose={handleMenuClose}
          id="user-menu"
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{
            paper: {
              elevation: 3,
              sx: { mt: 1, minWidth: 150 }
            }
          }}
        >
          <MenuItem sx={{ display: { xs: 'block', sm: 'none' }, pointerEvents: 'none', opacity: 0.6 }}>
            <Typography variant="body2" noWrap>{user?.email || t('layout.loading')}</Typography>
          </MenuItem>

          <MenuItem onClick={onOpenLogoutPopup} sx={{ color: 'error.main' }}>
            <ListItemIcon sx={{ color: 'error.main' }}>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            {t('layout.logout')}
          </MenuItem>
        </Menu>
      </Toolbar>

      <LogoutPopup
        isVisible={isLogoutPopupOpen}
        onClose={() => setIsLogoutPopupOpen(false)}
        onLogout={handleLogoutClick}
      />
    </AppBar>
  );
};
