import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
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
  const { t } = useTranslation();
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
      setErrorMsg(t('createLessonPopup.fillAllFields'));
      return;
    }

    if (topic.length < 2 || topic.length > 100) {
      setErrorMsg(t('createLessonPopup.topicLength'));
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
          setErrorMsg(err?.response?.data?.message || err.message || t('createLessonPopup.createError'));
        }
      }
    );
  };

  return (
    <BasePopup isVisible={open} onClose={handleClose}>
      <form onSubmit={handleSubmit}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 'bold', mb: 3 }}>
          {t('createLessonPopup.title')}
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
            label={t('createLessonPopup.topicLabel')}
            type="text"
            fullWidth
            variant="outlined"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isPending}
            placeholder={t('createLessonPopup.topicPlaceholder')}
          />

          <FormControl fullWidth variant="outlined">
            <InputLabel id="level-label">{t('createLessonPopup.levelLabel')}</InputLabel>
            <Select
              labelId="level-label"
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              label={t('createLessonPopup.levelLabel')}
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
            {t('createLessonPopup.cancel')}
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress size={20} color="inherit" /> : null}
            sx={{ minWidth: '120px' }}
          >
            {isPending ? t('createLessonPopup.creating') : t('createLessonPopup.create')}
          </Button>
        </Box>
      </form>
    </BasePopup>
  );
};
