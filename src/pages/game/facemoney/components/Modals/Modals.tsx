import React, { useState } from 'react';
import classes from './Modals.module.scss';
import { FeatureMarker, LightMode, Side, BanknoteLevel, Verdict } from '../../data/levelData';

import checkIcon from '../../../../../assets/img/facemoney/галка.png';
import crossIcon from '../../../../../assets/img/facemoney/крест.png';

import switchUfOn from '../../../../../assets/img/facemoney/свичуфвкл.png';
import switchUfOff from '../../../../../assets/img/facemoney/свичуфоткл.png';
import switchBackOn from '../../../../../assets/img/facemoney/свичзадвкл.png';
import switchBackOff from '../../../../../assets/img/facemoney/свичзадоткл.png';
import markerNumber from '../../../../../assets/img/facemoney/маркердляцифр.png';
import closeIconNormal from '../../../../../assets/img/facemoney/крестзыкрытьнеуф.png';
import closeIconUf from '../../../../../assets/img/facemoney/крестзыкрытьуф.png';
import closeIconBase from '../../../../../assets/img/facemoney/крестзыкрыть.png';

interface FeatureDetailModalProps {
  feature: FeatureMarker;
  lightMode: LightMode;
  onClose: () => void;
  onVerdict: (verdict: Verdict) => void;
}

export const FeatureDetailModal: React.FC<FeatureDetailModalProps> = ({ feature, lightMode, onClose, onVerdict }) => {
  const imageToDisplay = lightMode === 'uf' && feature.gameImageUF ? feature.gameImageUF : feature.gameImageNormal;
  const currentCloseIcon = lightMode === 'uf' ? closeIconUf : closeIconNormal;

  return (
    <div className={classes.modalOverlay} onClick={onClose}>
      <div className={classes.featureDetailContent} onClick={e => e.stopPropagation()}>
        <div className={classes.topBlock}>
          <img src={currentCloseIcon} className={classes.closeButton} alt="Закрыть" onClick={onClose} />
          <img src={imageToDisplay} alt="Макро-снимок признака" className={classes.featureDetailImage} />
        </div>

        <div className={classes.bottomBlocks}>
          <div className={classes.verdictBlock} onClick={() => onVerdict('real')}>
            <h2>Оригинал</h2>
            <img src={checkIcon} alt="Настоящий" />
          </div>
          <div className={classes.verdictBlock} onClick={() => onVerdict('fake')}>
            <h2>Подделка</h2>
            <img src={crossIcon} alt="Фальшивый" />
          </div>
        </div>
      </div>
    </div>
  );
};

interface HelpModalProps {
  levelData: BanknoteLevel;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ levelData, onClose }) => {
  const [side, setSide] = useState<Side>('front');
  const [ufActive, setUfActive] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureMarker | null>(null);

  const currentImage = ufActive
    ? levelData.banknoteImages[side].uf
    : levelData.banknoteImages[side].normal;

  const currentMode = ufActive ? 'uf' : 'normal';
  const currentFeatures = levelData.features.filter(f =>
    f.side === side && f.lightMode === currentMode
  );

  const handleOverlayClick = () => {
    if (selectedFeature) {
      setSelectedFeature(null);
    } else {
      onClose();
    }
  };

  return (
    <div className={classes.modalOverlay} onClick={handleOverlayClick}>
      <div 
        className={classes.helpModalContainer} 
        onClick={e => e.stopPropagation()}
        style={{ 
          filter: selectedFeature ? 'blur(10px) brightness(0.5)' : 'none'
        }}
      >
        <img src={closeIconBase} alt="Закрыть" className={classes.closeButton} onClick={onClose} />
        <h2 className={classes.helpTitle}>Пример настоящей купюры</h2>

        <div className={classes.helpBanknoteArea}>
          <img src={currentImage} alt="Banknote" className={classes.banknoteImg} />
          {ufActive && <div className={classes.ufOverlay} />}

          {currentFeatures.map((f, index) => (
            <div
              key={f.id}
              className={classes.helpMarker}
              style={{ left: `${f.x}%`, top: `${f.y}%` }}
              onClick={() => setSelectedFeature(f)}
            >
              <img src={markerNumber} alt="маркер" className={classes.markerBg} />
              <span className={classes.markerText}>{index + 1}</span>
            </div>
          ))}

        </div>

        <div className={classes.helpControls}>
          <div className={classes.helpToggles}>
            <div className={classes.toggleBlock}>
              <span className={classes.toggleLabel}>Воздействие УФ</span>
              <div className={classes.toggleImageBtn} onClick={() => setUfActive(!ufActive)}>
                <img src={ufActive ? switchUfOn : switchUfOff} alt="Воздействие УФ" />
              </div>
            </div>

            <div className={classes.toggleBlock}>
              <span className={classes.toggleLabel}>Обратная сторона</span>
              <div className={classes.toggleImageBtn} onClick={() => setSide(side === 'back' ? 'front' : 'back')}>
                <img src={side === 'back' ? switchBackOn : switchBackOff} alt="Обратная сторона" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedFeature && (
        <>
          <div className={classes.infoPopupOverlay} onClick={(e) => { e.stopPropagation(); setSelectedFeature(null); }} />
          <div className={classes.infoPopup} onClick={(e) => e.stopPropagation()}>
            <img
              src={closeIconNormal}
              alt="Закрыть"
              className={classes.popupCloseBtn}
              onClick={() => setSelectedFeature(null)}
            />
            <div className={classes.infoPopupText}>
              <h3>{selectedFeature.title}</h3>
              <p>{selectedFeature.description}</p>
            </div>
            <img
              className={classes.infoPopupImage}
              src={ufActive && selectedFeature.referenceImageUF ? selectedFeature.referenceImageUF : selectedFeature.referenceImageNormal}
              alt="Эталон"
            />
          </div>
        </>
      )}
    </div>
  );
};

interface ResultModalProps {
  isVictory: boolean;
  onGoBack: () => void;
  onRestart: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({ isVictory, onGoBack, onRestart }) => {
  return (
    <div className={classes.modalOverlay}>
      <div className={classes.resultModalContent}>
        <h2 style={isVictory ? { marginBottom: '30px' } : {}}>{isVictory ? 'Вы успешно справились с заданием' : 'Задание не пройдено'}</h2>
        
        {!isVictory && (
          <p style={{ fontSize: '24px', lineHeight: '1.5', margin: '30px 0', maxWidth: '550px', textAlign: 'center', color: '#333' }}>
            Попробуйте еще раз
          </p>
        )}

        {isVictory ? (
          <button onClick={onGoBack} style={{ fontFamily: "'Cruinn', sans-serif", padding: '20px 40px', cursor: 'pointer', fontSize: '24px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '12px' }}>
            Завершить
          </button>
        ) : (
          <button onClick={onRestart} style={{ fontFamily: "'Cruinn', sans-serif", padding: '20px 40px', cursor: 'pointer', fontSize: '24px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '12px' }}>
            Вернуться назад
          </button>
        )}
      </div>
    </div>
  );
};
