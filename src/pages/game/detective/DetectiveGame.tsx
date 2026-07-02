import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import classes from './DetectiveGame.module.scss';
import { Corkboard } from './components/Corkboard/Corkboard';
import { CaseDetailsModal, ClueDetailsModal, VictoryDefeatModal, HelpModal } from './components/Modals/Modals';
import { useDetectiveLogic } from './hooks/useDetectiveLogic';
import { level1Data, level2Data, Clue } from './data/levelData';
import { Button } from '../../../components/Button/Button';


import bgImage from '../../../assets/img/detective/заднийфон.png';
import dossierImage from '../../../assets/img/detective/бланкдела.png';

const DetectiveGame: React.FC = () => {
  const navigate = useNavigate();
  const {
    connections,
    activeTool,
    activePin,
    handleToolSelect,
    handlePinClick,
    handleConnect,
    handleLineClick,
    validateConnections,
    resetState,
  } = useDetectiveLogic();

  const [openedModal, setOpenedModal] = useState<'case' | 'clue' | 'victory' | 'defeat' | 'help' | null>(null);
  const [selectedClueId, setSelectedClueId] = useState<string | null>(null);
  const [currentLevelId, setCurrentLevelId] = useState(1);

  const levelData = currentLevelId === 1 ? level1Data : level2Data;

  const activeClue: Clue | undefined = selectedClueId
    ? levelData.clues.find(c => c.id === selectedClueId)
    : undefined;

  const handleClueClick = (clueId: string) => {
    setSelectedClueId(clueId);
    setOpenedModal('clue');
  };

  const handleValidation = () => {
    const isVictory = validateConnections(levelData.correctConnections);
    setOpenedModal(isVictory ? 'victory' : 'defeat');
  };

  return (
    <div className={classes.gameContainer} style={{ backgroundImage: `url(${bgImage})` }}>

      <div className={classes.bottomLeftControls}>
        <Button
          bgColor="pink"
          type="type1v2"
          onClick={() => {
            localStorage.setItem('fromGame', 'true');
            navigate('/Yur');
          }}
        >
          НАЗАД
        </Button>
        <div className={classes.helpIcon} onClick={() => setOpenedModal('help')}>?</div>
      </div>

      <div className={classes.mainContent}>

        <div className={classes.corkboardArea}>
          <Corkboard
            levelData={levelData}
            connections={connections}
            activeTool={activeTool}
            activePin={activePin}
            onPinClick={handlePinClick}
            onConnect={handleConnect}
            onLineClick={handleLineClick}
            onClueClick={handleClueClick}
            onToolSelect={handleToolSelect}
          />
        </div>

        <div className={classes.dossierArea}>
          <div
            className={classes.dossierPaper}
            style={{ backgroundImage: `url(${dossierImage})` }}
            onClick={() => setOpenedModal('case')}
          >
            <div className={classes.dossierHeader}>
              <h2>ДЕЛО №{levelData.id}</h2>
              <div style={{ width: '50%', height: '12px', backgroundColor: '#8a8075', borderRadius: '10px' }} />
            </div>

            <p className={classes.dossierText}>{levelData.description}</p>

            <img src={levelData.missingItemImage} alt="missing item" className={`${classes.missingItemImg} ${levelData.id === 2 ? classes.missingItemImgLevel2 : ''}`} />
          </div>
        </div>
      </div>

      <div className={classes.bottomBar}>
        <button className={classes.validateBtn} onClick={handleValidation}>
          ЗАВЕРШИТЬ РАССЛЕДОВАНИЕ
        </button>
      </div>


      {openedModal === 'case' && (
        <CaseDetailsModal
          title={levelData.title}
          description={levelData.expandedDescription}
          onClose={() => setOpenedModal(null)}
        />
      )}

      {openedModal === 'clue' && activeClue && (
        <ClueDetailsModal
          label={activeClue.label}
          image={activeClue.detailedImage}
          description={activeClue.detailedDescription}
          onClose={() => {
            setOpenedModal(null);
            setSelectedClueId(null);
          }}
        />
      )}

      {(openedModal === 'victory' || openedModal === 'defeat') && (
        <VictoryDefeatModal
          isVictory={openedModal === 'victory'}
          victoryText={levelData.victoryText}
          nextBtnText={currentLevelId < 2 ? 'СЛЕДУЮЩЕЕ ДЕЛО' : 'ВЕРНУТЬСЯ НАЗАД'}
          onClose={() => setOpenedModal(null)}
          onNextCase={() => {
            if (currentLevelId < 2) {
              setCurrentLevelId(currentLevelId + 1);
              resetState();
            } else {
              navigate('/Yur');
            }
          }}
        />
      )}

      {openedModal === 'help' && (
        <HelpModal onClose={() => setOpenedModal(null)} />
      )}
    </div>
  );
};

export default DetectiveGame;
