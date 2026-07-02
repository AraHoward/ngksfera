import React, { useState, useEffect } from 'react';
import classes from './Facemoney.module.scss';
import { Button } from '../../../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { level1Data, Side, Verdict, FeatureMarker } from './data/levelData';
import { FeatureDetailModal, HelpModal, ResultModal } from './components/Modals/Modals';

import markerQuestion from '../../../assets/img/facemoney/маркервопрос.png';
import markerCheck from '../../../assets/img/facemoney/маркергалка.png';
import markerCross from '../../../assets/img/facemoney/маркеркрест.png';

import switchUfOn from '../../../assets/img/facemoney/свичуфвкл.png';
import switchUfOff from '../../../assets/img/facemoney/свичуфоткл.png';
import switchBackOn from '../../../assets/img/facemoney/свичзадвкл.png';
import switchBackOff from '../../../assets/img/facemoney/свичзадоткл.png';
import helpIcon from '../../../assets/img/facemoney/реальнаякупюра1.png';

const Facemoney: React.FC = () => {
  const navigate = useNavigate();
  const [side, setSide] = useState<Side>('front');
  const [ufActive, setUfActive] = useState(false);

  const [playerVerdicts, setPlayerVerdicts] = useState<Record<string, Verdict>>({});

  const [activeModal, setActiveModal] = useState<'none' | 'featureDetail' | 'help' | 'result'>('none');
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null);
  const [isVictory, setIsVictory] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [gameFeatures, setGameFeatures] = useState<FeatureMarker[]>([]);

  const initializeGame = () => {
    const allFeatures = [...level1Data.features];
    for (let i = allFeatures.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allFeatures[i], allFeatures[j]] = [allFeatures[j], allFeatures[i]];
    }

    const newFeatures = allFeatures.map((f, index) => {
      if (index < 5) {
        return {
          ...f,
          isActuallyFake: true,
          gameImageNormal: f.fakeImageNormal || f.referenceImageNormal,
          ...(f.fakeImageUF ? { gameImageUF: f.fakeImageUF } : {})
        };
      }
      return {
        ...f,
        isActuallyFake: false,
        gameImageNormal: f.referenceImageNormal,
        ...(f.referenceImageUF ? { gameImageUF: f.referenceImageUF } : {})
      };
    });

    setGameFeatures(newFeatures);
    setPlayerVerdicts({});
    setSide('front');
    setUfActive(false);
    setActiveModal('none');
    setShowErrors(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const levelData = { ...level1Data, features: gameFeatures };
  const currentImage = ufActive
    ? levelData.banknoteImages[side].uf
    : levelData.banknoteImages[side].normal;

  const currentMode = ufActive ? 'uf' : 'normal';
  const currentFeatures = levelData.features.filter(f =>
    f.side === side && f.lightMode === currentMode
  );
  const selectedFeature = selectedFeatureId ? levelData.features.find(f => f.id === selectedFeatureId) : null;

  const handleMarkerClick = (featureId: string) => {
    setSelectedFeatureId(featureId);
    setActiveModal('featureDetail');
  };

  const handleVerdict = (verdict: Verdict) => {
    if (selectedFeatureId) {
      setPlayerVerdicts(prev => ({
        ...prev,
        [selectedFeatureId]: verdict
      }));
    }
    setActiveModal('none');
    setSelectedFeatureId(null);
    setShowErrors(false);
  };

  const validateResults = () => {
    let win = true;
    for (const feature of levelData.features) {
      const playerChoice = playerVerdicts[feature.id] || 'untested';

      if (feature.isActuallyFake && playerChoice !== 'fake') {
        win = false; break;
      }
      if (!feature.isActuallyFake && playerChoice !== 'real') {
        win = false; break;
      }
    }
    
    setIsVictory(win);
    setActiveModal('result');
    setShowErrors(false);
  };

  const getMarkerErrorClass = (feature: FeatureMarker) => {
    if (!showErrors) return '';
    const choice = playerVerdicts[feature.id] || 'untested';
    if (feature.isActuallyFake && choice !== 'fake') return classes.errorGlow;
    if (!feature.isActuallyFake && choice !== 'real') return classes.errorGlow;
    return '';
  };

  const renderMarkerIcon = (featureId: string) => {
    const verdict = playerVerdicts[featureId];
    if (verdict === 'real') return <img src={markerCheck} alt="real" style={{ width: '100%', height: '100%' }} />;
    if (verdict === 'fake') return <img src={markerCross} alt="fake" style={{ width: '100%', height: '100%' }} />;
    return <img src={markerQuestion} alt="?" style={{ width: '100%', height: '100%' }} />;
  };

  return (
    <div className={classes.gameContainer}>
      <div className={classes.mainContentWrapper}>
        <div className={classes.header}>
          <p>Найдите все признаки, указывающие на подделку купюры</p>
          <h2>Фальшивая купюра</h2>
        </div>

        <div className={classes.banknoteArea}>
          <img src={currentImage} alt="Банкнота" className={classes.mainImage} />
          {ufActive && <div className={classes.ufOverlay} />}

          {currentFeatures.map(f => (
            <div
              key={f.id}
              className={`${classes.marker} ${playerVerdicts[f.id] ? classes.tested : ''} ${getMarkerErrorClass(f)}`}
              style={{ left: `${f.x}%`, top: `${f.y}%` }}
              onClick={() => handleMarkerClick(f.id)}
            >
              {renderMarkerIcon(f.id)}
            </div>
          ))}
        </div>

        <div className={classes.bottomBar}>
          <div className={classes.leftControls}>
            <Button bgColor="pink" type="type1v2" onClick={() => navigate(-1)}>
              НАЗАД
            </Button>
            <button className={classes.helpBtn} onClick={() => setActiveModal('help')}>
              <img src={helpIcon} alt="Справка" />
            </button>
          </div>

          <div className={classes.toggles}>
            <div className={classes.toggleGroup}>
              <span className={classes.toggleLabel}>Воздействие УФ</span>
              <div className={classes.toggleImageBtn} onClick={() => setUfActive(!ufActive)}>
                <img src={ufActive ? switchUfOn : switchUfOff} alt="Воздействие УФ" />
              </div>
            </div>

            <div className={classes.toggleGroup}>
              <span className={classes.toggleLabel}>Обратная сторона</span>
              <div className={classes.toggleImageBtn} onClick={() => setSide(side === 'back' ? 'front' : 'back')}>
                <img src={side === 'back' ? switchBackOn : switchBackOff} alt="Обратная сторона" />
              </div>
            </div>
          </div>

          <div className={classes.rightControls}>
            <button className={classes.checkBtn} onClick={validateResults}>
              Проверить
            </button>
          </div>
        </div>
      </div>

      {activeModal === 'featureDetail' && selectedFeature && (
        <FeatureDetailModal
          feature={selectedFeature}
          lightMode={ufActive ? 'uf' : 'normal'}
          onClose={() => { setActiveModal('none'); setSelectedFeatureId(null); }}
          onVerdict={handleVerdict}
        />
      )}

      {activeModal === 'help' && (
        <HelpModal
          levelData={levelData}
          onClose={() => setActiveModal('none')}
        />
      )}

      {activeModal === 'result' && (
        <ResultModal
          isVictory={isVictory}
          onGoBack={() => navigate(-1)}
          onRestart={() => {
            setActiveModal('none');
            setShowErrors(true);
          }}
        />
      )}
    </div>
  );
};

export default Facemoney;
