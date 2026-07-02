import React from "react";
import classes from "./Modals.module.scss";
import { Syndrome, ActionOption } from "../data/levelData";
import { ValidationStatus } from "../hooks/useDetispecLogic";
import closeIcon from '../../../../assets/img/detispec/крест.png';
import checkIcon from '../../../../assets/img/detispec/галка.png';

interface InfoModalProps {
  syndrome: Syndrome;
  onClose: () => void;
  onNext: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ syndrome, onClose, onNext }) => {
  return (
    <div className={classes.infoOverlay} onClick={onClose}>
      <div className={classes.infoModal} onClick={e => e.stopPropagation()}>
        <button className={classes.closeBtn} onClick={onClose}>
          <img src={closeIcon} alt="close" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </button>
        <h2>{syndrome.shortTitle}</h2>
        <p>{syndrome.description}</p>
        <button className={classes.nextBtn} onClick={onNext}>Далее</button>
      </div>
    </div>
  );
};

interface ActionModalProps {
  syndrome: Syndrome;
  selectedActions: Set<string>;
  validationStatus: ValidationStatus;
  onClose: () => void;
  onToggleAction: (id: string) => void;
  onCheck: () => void;
}

export const ActionModal: React.FC<ActionModalProps> = ({
  syndrome,
  selectedActions,
  validationStatus,
  onClose,
  onToggleAction,
  onCheck
}) => {
  return (
    <div className={classes.actionOverlay} onClick={onClose}>
      <div className={classes.actionModalWrapper} onClick={e => e.stopPropagation()}>

        {validationStatus === 'error' && (
          <div className={classes.statusBanner}>Неверно!</div>
        )}
        {validationStatus === 'success' && (
          <div className={`${classes.statusBanner} ${classes.success}`}>Все верно!</div>
        )}

        <div className={classes.actionModal}>
          <button className={classes.closeBtn} onClick={onClose}>
            <img src={closeIcon} alt="close" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </button>

          <h2>{syndrome.title}</h2>
          <div className={classes.subtitle}>Выбери правильный подход:</div>

          <div className={classes.grid}>
            {syndrome.actions.map(action => (
              <div
                key={action.id}
                className={classes.actionItem}
                onClick={() => {
                  if (validationStatus !== 'success') {
                    onToggleAction(action.id);
                  }
                }}
              >
                <div className={`${classes.checkbox} ${selectedActions.has(action.id) ? classes.checked : ''}`}>
                  {selectedActions.has(action.id) && <img src={checkIcon} alt="check" style={{ width: '80%', height: '80%', objectFit: 'contain' }} />}
                </div>
                <span>{action.text}</span>
              </div>
            ))}
          </div>

          <div className={classes.bottomRow}>
            {validationStatus !== 'success' && (
              <button
                className={classes.checkBtn}
                onClick={onCheck}
              >
                Проверить
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface VictoryModalProps {
  onReturn: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({ onReturn }) => {
  return (
    <div className={classes.actionOverlay}>
      <div className={classes.victoryModal} onClick={e => e.stopPropagation()}>
        <p>Вы справились с заданием!</p>
        <button onClick={onReturn}>
          Назад
        </button>
      </div>
    </div>
  );
};
