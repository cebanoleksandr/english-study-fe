import React, { useState } from 'react';
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
  Box,
  Typography,
  Button
} from '@mui/material';
import BasePopup from './BasePopup';
import { useGenerateLesson } from '../../reactQuery/mutations/lessons/useLessonsMutations';

interface CreateLessonPopupProps {
  open: boolean;
  onClose: () => void;
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const CreateLessonPopup: React.FC<CreateLessonPopupProps> = ({ open, onClose }) => {
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const { mutate: generateLesson, isPending } = useGenerateLesson();

  const handleClose = () => {
    setTopic('');
    setLevel('');
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!topic.trim() || !level) {
      setErrorMsg('Будь ласка, заповніть всі поля');
      return;
    }

    if (topic.length < 2 || topic.length > 100) {
      setErrorMsg('Тема повинна містити від 2 до 100 символів');
      return;
    }

    setErrorMsg('');
    
    generateLesson(
      { topic, level },
      {
        onSuccess: () => {
          handleClose();
        },
        onError: (err: any) => {
          setErrorMsg(err?.response?.data?.message || err.message || 'Помилка при створенні уроку');
        }
      }
    );
  };

  return (
    <BasePopup isVisible={open} onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
          Створити новий урок
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mb: 4 }}>
          {errorMsg && (
            <Alert severity="error">
              {errorMsg}
            </Alert>
          )}
          
          <TextField
            autoFocus
            id="topic"
            label="Тема уроку (наприклад: Present Simple, Travelling)"
            type="text"
            fullWidth
            variant="outlined"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isPending}
            placeholder="Введіть тему..."
          />
          
          <FormControl fullWidth variant="outlined">
            <InputLabel id="level-label">Рівень англійської</InputLabel>
            <Select
              labelId="level-label"
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              label="Рівень англійської"
              disabled={isPending}
              MenuProps={{
                sx: { zIndex: 1500 }
              }}
            >
              {LEVELS.map((lvl) => (
                <MenuItem key={lvl} value={lvl}>
                  {lvl}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button onClick={handleClose} disabled={isPending} color="inherit">
            Скасувати
          </Button>
          <Button 
            type="submit" 
            variant="contained" 
            color="primary"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress size={20} color="inherit" /> : null}
            sx={{ minWidth: '120px' }}
          >
            {isPending ? 'Генерація...' : 'Створити'}
          </Button>
        </Box>
      </form>
    </BasePopup>
  );
};
