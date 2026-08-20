import { useTranslation } from 'react-i18next';
import {
  Container,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  type SelectChangeEvent,
} from '@mui/material';
import type { PaletteMode } from '@mui/material';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '../i18n';
import { useThemeMode } from '../theme/ThemeModeContext';

const THEME_MODES: PaletteMode[] = ['light', 'dark'];

const Settings = () => {
  const { t, i18n } = useTranslation();
  const { mode, setMode } = useThemeMode();

  const handleLanguageChange = (event: SelectChangeEvent) => {
    i18n.changeLanguage(event.target.value as SupportedLanguage);
  };

  const handleThemeChange = (event: SelectChangeEvent) => {
    setMode(event.target.value as PaletteMode);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', mb: 3 }}>
        {t('settings.title')}
      </Typography>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack spacing={3}>
          <FormControl fullWidth variant="outlined">
            <InputLabel id="language-label">{t('settings.language')}</InputLabel>
            <Select
              labelId="language-label"
              id="language"
              value={i18n.resolvedLanguage}
              onChange={handleLanguageChange}
              label={t('settings.language')}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <MenuItem key={lang} value={lang}>
                  {t(`languages.${lang}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth variant="outlined">
            <InputLabel id="theme-label">{t('settings.theme')}</InputLabel>
            <Select
              labelId="theme-label"
              id="theme"
              value={mode}
              onChange={handleThemeChange}
              label={t('settings.theme')}
            >
              {THEME_MODES.map((themeMode) => (
                <MenuItem key={themeMode} value={themeMode}>
                  {t(`themeModes.${themeMode}`)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Settings;
