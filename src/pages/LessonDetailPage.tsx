import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  List,
  ListItem,
  ListItemText,
  Radio,
} from '@mui/material';
import { useLesson } from '../reactQuery/queries/lessons/useLesson';
import { useSubmitQuiz } from '../reactQuery/mutations/lessons/useSubmitQuiz';
import type { QuizResult } from '../services/interfaces';

export const LessonDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: lesson, isLoading, error } = useLesson(id);
  
  const { mutate: submitQuiz, isPending: isSubmitting } = useSubmitQuiz(id!);

  const [answers, setAnswers] = useState<string[]>([]);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    if (lesson?.quiz) {
      setAnswers(new Array(lesson.quiz.length).fill(''));
    }
  }, [lesson]);

  const handleSelectOption = (questionIndex: number, option: string) => {
    if (quizResult) return;

    setAnswers((prev) => {
      const newAnswers = [...prev];
      newAnswers[questionIndex] = option;
      return newAnswers;
    });
  };

  const handleSubmitQuiz = () => {
    if (answers.includes('')) {
      return;
    }

    submitQuiz(
      { answers },
      {
        onSuccess: (resultData) => {
          setQuizResult(resultData);
        },
        onError: () => {
          alert('Сталася помилка під час перевірки вікторини.');
        },
      }
    );
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !lesson) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          Помилка завантаження уроку. Можливо, він був видалений або не існує.
        </Alert>
        <Button sx={{ mt: 2 }} onClick={() => navigate(-1)} variant="outlined">
          Повернутися назад
        </Button>
      </Container>
    );
  }

  const isAllAnswered = answers.length > 0 && !answers.includes('');

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Button onClick={() => navigate(-1)} variant="text" sx={{ mb: 2 }}>
          ← Назад до списку
        </Button>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography sx={{ fontWeight: 'bold' }} variant="h4" component="h1">
            {lesson.topic}
          </Typography>
          <Chip
            label={lesson.level}
            color="primary"
            sx={{ fontWeight: 'bold', fontSize: '1rem', px: 1 }}
          />
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Створено: {new Date(lesson.createdAt).toLocaleDateString()}
        </Typography>
      </Box>

      {lesson.words && lesson.words.length > 0 && (
        <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            📚 Словник (Vocabulary)
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold' }}>Слово</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Транскрипція</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Переклад</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {lesson.words.map((wordObj, index) => (
                  <TableRow key={index} hover>
                    <TableCell sx={{ fontWeight: 500 }}>{wordObj.word}</TableCell>
                    <TableCell color="text.secondary">{wordObj.transcription}</TableCell>
                    <TableCell>{wordObj.translation}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {lesson.text && (
        <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            📖 Текст (Reading)
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Typography 
            variant="body1" 
            sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, fontSize: '1.1rem' }}
          >
            {lesson.text}
          </Typography>
        </Paper>
      )}

      {lesson.quiz && lesson.quiz.length > 0 && (
        <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              ✍️ Вікторина (Quiz)
            </Typography>
            
            {quizResult && (
              <Chip
                label={`Ваш бал: ${quizResult.score}% (${quizResult.correctAnswers} з ${quizResult.totalQuestions})`}
                color={quizResult.score >= 80 ? 'success' : quizResult.score >= 50 ? 'warning' : 'error'}
                sx={{ fontWeight: 'bold', fontSize: '1.1rem', py: 2.5 }}
              />
            )}
          </Box>
          <Divider sx={{ mb: 3 }} />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {lesson.quiz.map((q, qIndex) => {
              const resultDetail = quizResult?.details[qIndex];

              return (
                <Box key={qIndex}>
                  <Typography sx={{ fontSize: '1.1rem', mb: 1.5 }} variant="h6">
                    {qIndex + 1}. {q.question}
                  </Typography>
                  <List disablePadding>
                    {q.options.map((option, oIndex) => {
                      const isSelected = answers[qIndex] === option;
                      let bgColor = 'transparent';
                      let borderColor = 'divider';
                      let textColor = 'text.primary';
                      let radioColor: "primary" | "success" | "error" = 'primary';

                      if (quizResult && resultDetail) {
                        const isCorrectAnswer = option === resultDetail.correctAnswer;
                        const isUserWrongAnswer = isSelected && !resultDetail.isCorrect;

                        if (isCorrectAnswer) {
                          bgColor = 'success.50';
                          borderColor = 'success.main';
                          textColor = 'success.dark';
                          radioColor = 'success';
                        } else if (isUserWrongAnswer) {
                          bgColor = 'error.50';
                          borderColor = 'error.main';
                          textColor = 'error.dark';
                          radioColor = 'error';
                        }
                      } 
                      else if (isSelected) {
                        borderColor = 'primary.main';
                        bgColor = 'primary.50';
                      }

                      return (
                        <ListItem 
                          key={oIndex} 
                          disablePadding 
                          onClick={() => handleSelectOption(qIndex, option)}
                          sx={{ 
                            mb: 1, 
                            border: '1px solid',
                            borderColor,
                            borderRadius: 1,
                            backgroundColor: bgColor,
                            cursor: quizResult ? 'default' : 'pointer',
                            transition: 'all 0.2s',
                            '&:hover': {
                              backgroundColor: quizResult ? bgColor : 'action.hover',
                            }
                          }}
                        >
                          <Radio 
                            checked={isSelected}
                            disabled={!!quizResult}
                            color={radioColor}
                            sx={{ p: 1, ml: 1 }}
                          />
                          <ListItemText 
                            primary={option} 
                            sx={{ 
                              m: 0, 
                              color: textColor,
                              fontWeight: isSelected || (quizResult && option === resultDetail?.correctAnswer) ? 'bold' : 'normal'
                            }} 
                          />
                          
                          {quizResult && option === resultDetail?.correctAnswer && (
                            <Chip label="Правильна відповідь" size="small" color="success" sx={{ mr: 2 }} />
                          )}
                          {quizResult && isSelected && !resultDetail?.isCorrect && (
                            <Chip label="Ваша відповідь" size="small" color="error" sx={{ mr: 2 }} />
                          )}
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
              );
            })}
          </Box>

          {!quizResult && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                disabled={!isAllAnswered || isSubmitting}
                onClick={handleSubmitQuiz}
                startIcon={isSubmitting ? <CircularProgress size={20} color="inherit" /> : null}
                sx={{ minWidth: '200px' }}
              >
                {isSubmitting ? 'Перевірка...' : 'Завершити тест'}
              </Button>
            </Box>
          )}
        </Paper>
      )}
    </Container>
  );
};
