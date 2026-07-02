import { useState, useCallback } from 'react';
import { Syndrome } from '../data/levelData';

export type ModalState = 'none' | 'info' | 'actions' | 'victory';
export type ValidationStatus = 'none' | 'success' | 'error';

export const useDetispecLogic = (totalSyndromes: number) => {
  const [solvedSyndromes, setSolvedSyndromes] = useState<string[]>([]);
  const [activeSyndromeId, setActiveSyndromeId] = useState<string | null>(null);
  const [modalState, setModalState] = useState<ModalState>('none');
  const [selectedActionsMap, setSelectedActionsMap] = useState<Record<string, Set<string>>>({});
  const [validationStatus, setValidationStatus] = useState<ValidationStatus>('none');

  const selectedActions = activeSyndromeId ? (selectedActionsMap[activeSyndromeId] || new Set<string>()) : new Set<string>();

  const openSyndrome = useCallback((id: string) => {
    setActiveSyndromeId(id);
    setModalState('info');

    setValidationStatus(prev => {
      return 'none';
    });
  }, []);
  const openSyndromeWithDeps = useCallback((id: string) => {
    setActiveSyndromeId(id);
    setModalState('info');
    if (solvedSyndromes.includes(id)) {
      setValidationStatus('success');
    } else {
      setValidationStatus('none');
    }
  }, [solvedSyndromes]);

  const openActions = useCallback(() => {
    setModalState('actions');
  }, []);

  const closeModals = useCallback(() => {
    setModalState('none');
    setActiveSyndromeId(null);
    setValidationStatus('none');
  }, []);

  const toggleAction = useCallback((actionId: string) => {
    if (!activeSyndromeId) return;

    setSelectedActionsMap((prev) => {
      const currentSet = prev[activeSyndromeId] || new Set();
      const newSet = new Set(currentSet);
      if (newSet.has(actionId)) {
        newSet.delete(actionId);
      } else {
        newSet.add(actionId);
      }
      return { ...prev, [activeSyndromeId]: newSet };
    });

    if (validationStatus === 'error' || validationStatus === 'success') {
      setValidationStatus('none');
    }
  }, [validationStatus, activeSyndromeId]);

  const validateSelection = useCallback((syndrome: Syndrome) => {
    const currentSelected = selectedActionsMap[syndrome.id] || new Set();
    const correctActionIds = syndrome.actions.filter(a => a.isCorrect).map(a => a.id);

    const isCountMatch = currentSelected.size === correctActionIds.length;
    const isAllCorrect = Array.from(currentSelected).every(id => correctActionIds.includes(id));

    if (isCountMatch && isAllCorrect) {
      setValidationStatus('success');
      setSolvedSyndromes(prev => Array.from(new Set([...prev, syndrome.id])));
    } else {
      setValidationStatus('error');
      setSolvedSyndromes(prev => prev.filter(id => id !== syndrome.id));
    }
  }, [selectedActionsMap]);

  return {
    solvedSyndromes,
    activeSyndromeId,
    modalState,
    selectedActions,
    validationStatus,
    openSyndrome: openSyndromeWithDeps,
    openActions,
    closeModals,
    toggleAction,
    validateSelection
  };
};
