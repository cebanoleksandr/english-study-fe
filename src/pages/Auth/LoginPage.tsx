import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, TextField, Box, Typography, Container, Paper, Alert, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { loginSchema } from './validation';
import { useLoginMutation } from '../../reactQuery/mutations/auth/useAuthMutations';
import type { LoginDto } from '../../services/interfaces';

type LoginFormValues = Required<yup.InferType<typeof loginSchema>>;

export const LoginPage = () => {
  const { t } = useTranslation();
  const { mutate, isPending, error: mutationError } = useLoginMutation();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema) as any,
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    mutate(data as LoginDto);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
          <Typography component="h1" variant="h5" align="center" gutterBottom>
            {t('auth.login.title')}
          </Typography>

          {mutationError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {mutationError.message || t('auth.login.genericError')}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1 }}>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label={t('auth.login.email')}
                  autoComplete="email"
                  autoFocus
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  disabled={isPending}
                  slotProps={{
                    formHelperText: {
                      sx: { position: 'absolute', bottom: '-20px' }
                    }
                  }}
                  sx={{ mb: 3 }} 
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  margin="normal"
                  required
                  fullWidth
                  label={t('auth.login.password')}
                  type="password"
                  id="password"
                  autoComplete="current-password"
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  disabled={isPending}
                  slotProps={{
                    formHelperText: {
                      sx: { position: 'absolute', bottom: '-20px' }
                    }
                  }}
                  sx={{ mb: 3 }}
                />
              )}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 2, mb: 2 }}
              disabled={isPending}
            >
              {isPending ? t('auth.login.submitting') : t('auth.login.submit')}
            </Button>

            <Box sx={{ textAlign: 'center', mt: 1 }}>
              <Link component={RouterLink} to="/auth/register" variant="body2">
                {t('auth.login.noAccount')}
              </Link>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};
