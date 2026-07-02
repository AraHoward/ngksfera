import React from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './detispes.module.scss';
import { useDetispecLogic } from './hooks/useDetispecLogic';
import { levelData } from './data/levelData';
import { InfoModal, ActionModal, VictoryModal } from './component/Modals';
import { Button } from '../../../components/Button/Button';

import bgImage from '../../../assets/img/detispec/заднийфон.png';
import questionIcon from '../../../assets/img/detispec/вопроснепройденныйсиндром.png';
import checkIcon from '../../../assets/img/detispec/галкапройденныйсиндром.png';


export const DetispecGame: React.FC = () => {
  const navigate = useNavigate();

  const gameData = React.useMemo(() => {
    return levelData.map(syndrome => ({
      ...syndrome,
      actions: [...syndrome.actions].sort(() => Math.random() - 0.5)
    }));
  }, []);

  const {
    solvedSyndromes,
    activeSyndromeId,
    modalState,
    selectedActions,
    validationStatus,
    openSyndrome,
    openActions,
    closeModals,
    toggleAction,
    validateSelection
  } = useDetispecLogic(gameData.length);

  const activeSyndrome = activeSyndromeId ? gameData.find(s => s.id === activeSyndromeId) : null;

  return (
    <div className={classes.gameContainer} style={{ backgroundImage: `url(${bgImage})` }}>
      {gameData.map(syndrome => {
        const isSolved = solvedSyndromes.includes(syndrome.id);
          return (
            <div
              key={syndrome.id}
              className={classes.marker}
              style={{ left: `${syndrome.markerPosition.x}%`, top: `${syndrome.markerPosition.y}%` }}
              onClick={() => openSyndrome(syndrome.id)}
            >
              {isSolved ? (
                <img src={checkIcon} alt="done" />
              ) : (
                <img src={questionIcon} alt="question" />
              )}
            </div>
          );
        })}

        <div className={classes.bottomLeftControls}>
          <Button
            bgColor="pink"
            type="type1v2"
            onClick={() => {
              localStorage.setItem('fromGame', 'true');
              navigate('/SpecialKinder');
            }}
          >
            НАЗАД
          </Button>
        </div>

        {modalState === 'info' && activeSyndrome && (
          <InfoModal
            syndrome={activeSyndrome}
            onClose={closeModals}
            onNext={openActions}
          />
        )}

        {modalState === 'actions' && activeSyndrome && (
          <ActionModal
            syndrome={activeSyndrome}
            selectedActions={selectedActions}
            validationStatus={validationStatus}
            onClose={closeModals}
            onToggleAction={toggleAction}
            onCheck={() => validateSelection(activeSyndrome)}
          />
        )}

        {solvedSyndromes.length === gameData.length && modalState === 'none' && (
          <VictoryModal
            onReturn={() => {
              localStorage.setItem('fromGame', 'true');
              navigate('/SpecialKinder');
            }}
          />
        )}
    </div>
  );
};

export default DetispecGame;