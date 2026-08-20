import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Button, TextField, Box, Typography, Container, Paper, Alert, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { registerSchema } from './validation';
import { useRegisterMutation } from '../../reactQuery/mutations/auth/useAuthMutations';
import type { RegisterDto } from '../../services/interfaces';

type RegisterFormValues = Required<yup.InferType<typeof registerSchema>>;

export const RegisterPage = () => {
  const { t } = useTranslation();
  const { mutate, isPending, error: mutationError } = useRegisterMutation();

  const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema) as any,
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    console.log('Submitting registration:', data);
    mutate(data as RegisterDto);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={3} sx={{ padding: 4, width: '100%' }}>
          <Typography component="h1" variant="h5" align="center" gutterBottom>
            {t('auth.register.title')}
          </Typography>

          {mutationError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {mutationError.message || t('auth.register.genericError')}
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
                  label={t('auth.register.email')}
                  autoComplete="email"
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
                  label={t('auth.register.password')}
                  type="password"
                  id="password"
                  autoComplete="new-password"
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
              {isPending ? t('auth.register.submitting') : t('auth.register.submit')}
            </Button>

            <Box sx={{ textAlign: 'center', mt: 1 }}>
              <Link component={RouterLink} to="/auth/login" variant="body2">
                {t('auth.register.haveAccount')}
              </Link>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};
