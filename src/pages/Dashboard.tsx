import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Container,
  Box,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';
import { useLessons } from '../reactQuery/queries/lessons/useLessons';
import { CreateLessonPopup } from '../components/popups/CreateLessonPopup';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { t } = useTranslation();
  const { data: lessons, isLoading, error } = useLessons();
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateLessonPopupOpen, setIsCreateLessonPopupOpen] = useState(false);

  const navigate = useNavigate();

  const navigateToLesson = (lessonId: string) => {
    navigate(`/app/lessons/${lessonId}`);
  };

  const filteredLessons = lessons?.filter(lesson =>
    lesson.topic.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">{t('dashboard.loadError')}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2,
          mb: 4,
        }}
      >
        <TextField
          variant="outlined"
          placeholder={t('dashboard.searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ flex: 1, maxWidth: { sm: '400px' } }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={() => setIsCreateLessonPopupOpen(true)}
          sx={{ py: 1 }}
        >
          {t('dashboard.createLesson')}
        </Button>
      </Box>

      {filteredLessons.length > 0 ? (
        <Grid container spacing={3}>
          {filteredLessons.map((lesson) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={lesson.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{ fontWeight: 600, lineHeight: 1.2, mr: 1 }}
                    >
                      {lesson.topic}
                    </Typography>
                    <Chip
                      label={lesson.level}
                      size="small"
                      color="primary"
                      sx={{ fontWeight: 'bold', backgroundColor: '#e7f1ff', color: '#007bff' }}
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                    {t('dashboard.wordsCount', { count: lesson.words?.length || 0 })}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('dashboard.questionsCount', { count: lesson.quiz?.length || 0 })}
                  </Typography>
                </CardContent>

                <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2, pt: 0 }}>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(lesson.createdAt).toLocaleDateString()}
                  </Typography>
                  <Button size="small" variant="outlined" onClick={() => navigateToLesson(lesson.id)}>
                    {t('dashboard.open')}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: "center", mt: 8 }}>
          <Typography variant="h6" color="text.secondary">
            {searchQuery
              ? t('dashboard.noResults')
              : t('dashboard.noLessons')}
          </Typography>
        </Box>
      )}

      <CreateLessonPopup
        open={isCreateLessonPopupOpen} 
        onClose={() => setIsCreateLessonPopupOpen(false)} 
      />
    </Container>
  );
};

export default Dashboard;
