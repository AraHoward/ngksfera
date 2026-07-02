import React from 'react';
import modalBg from '../../../../../assets/img/detective/модальноеокно.png';
import closeBtn from '../../../../../assets/img/detective/кнопказакрыть.png';
import classes from './Modals.module.scss';

export const CaseDetailsModal: React.FC<{ title: string; description: string; onClose: () => void }> = ({ title, description, onClose }) => (
  <div className={classes.overlay} onClick={onClose}>
    <div className={classes.modalContainer} onClick={e => e.stopPropagation()}>
      <img src={modalBg} alt="modal bg" className={classes.bgImg} />
      <button className={classes.closeBtn} onClick={onClose}>
        <img src={closeBtn} alt="close" />
      </button>

      <div className={classes.headerContainer}>
        <h2 className={classes.title}>ДЕЛО №{title}</h2>
        <div className={`${classes.greyLine} ${classes.widthCase}`} />
      </div>

      <div className={classes.textBlock}>
        {description}
      </div>
    </div>
  </div>
);

export const ClueDetailsModal: React.FC<{ label: string; description: string; image: string; onClose: () => void }> = ({ label, description, image, onClose }) => (
  <div className={classes.overlay} onClick={onClose}>
    <div className={classes.modalContainer} onClick={e => e.stopPropagation()}>
      <img src={modalBg} alt="modal bg" className={classes.bgImg} />
      <button className={classes.closeBtn} onClick={onClose}>
        <img src={closeBtn} alt="close" />
      </button>

      <div className={classes.headerContainer}>
        <h2 className={classes.title}>{label}</h2>
        <div className={`${classes.greyLine} ${classes.widthClue}`} />
      </div>

      <div className={classes.clueContent}>
        <img src={image} alt={label} className={classes.clueImage} />
        <div className={`${classes.textBlock} ${classes.clueText}`}>
          {description.split('\n').map((line, idx) => (
            <React.Fragment key={idx}>
              {idx === 0 ? (
                <b style={{ display: 'block', marginBottom: '12px' }}>{line}</b>
              ) : (
                <React.Fragment>
                  {line}
                  {idx < description.split('\n').length - 1 && <br />}
                </React.Fragment>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const VictoryDefeatModal: React.FC<{ isVictory: boolean; victoryText: string; nextBtnText?: string; onClose: () => void; onNextCase?: () => void }> = ({ isVictory, victoryText, nextBtnText = "СЛЕДУЮЩЕЕ ДЕЛО", onClose, onNextCase }) => {
  if (!isVictory) {
    return (
      <div className={classes.overlay} onClick={onClose}>
        <div className={classes.modalContainer} onClick={e => e.stopPropagation()}>
          <img src={modalBg} alt="modal bg" className={classes.bgImg} />
          <button className={classes.closeBtn} onClick={onClose}>
            <img src={closeBtn} alt="close" />
          </button>

          <div className={`${classes.headerContainer} ${classes.headerContainerDefeat}`}>
            <h2 className={`${classes.title} ${classes.medium}`}>РАССЛЕДОВАНИЕ НЕ ЗАВЕРШЕНО</h2>
            <div className={`${classes.greyLine} ${classes.widthDefeat}`} />
          </div>

          <div className={`${classes.textBlock} ${classes.defeatText}`}>
            {'Судья вернул дело на доработку! В вашей логической цепочке есть ошибки, либо картина преступления раскрыта не до конца.\n\nПлан действий:\n  1. Убедиться, что подозрения с невиновных сняты (подтвердить их алиби).\n  2. Связать настоящего преступника со всеми уликами, которые на него указывают.\n\nПеречитайте досье и подсказки к иконкам еще раз.\nВнимательность — главное оружие следователя!'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={classes.overlay} onClick={onClose}>
      <div className={`${classes.modalContainer} ${classes.victoryContainer}`} onClick={e => e.stopPropagation()}>
        <img src={modalBg} alt="modal bg" className={classes.bgImg} />
        <button className={classes.closeBtn} onClick={onClose}>
          <img src={closeBtn} alt="close" />
        </button>

        <div className={`${classes.headerContainer} ${classes.headerContainerVictory}`}>
          <h2 className={`${classes.title} ${classes.large} ${classes.uppercase}`}>ДЕЛО ЗАКРЫТО</h2>
          <div className={`${classes.greyLine} ${classes.widthVictory}`} />
        </div>

        <div className={`${classes.textBlock} ${classes.victoryText}`}>
          {victoryText}
        </div>

        <button
          onClick={() => {
            onClose();
            if (onNextCase) onNextCase();
          }}
          className={classes.nextCaseBtn}
        >
          {nextBtnText}
        </button>
      </div>
    </div>
  );
};

export const HelpModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className={classes.overlay} onClick={onClose}>
    <div className={classes.modalContainer} onClick={e => e.stopPropagation()}>
      <img src={modalBg} alt="modal bg" className={classes.bgImg} />
      <button className={classes.closeBtn} onClick={onClose}>
        <img src={closeBtn} alt="close" />
      </button>

      <div className={classes.headerContainer}>
        <h2 className={classes.title}>Памятка детектива</h2>
        <div className={`${classes.greyLine} ${classes.widthHelp}`} />
      </div>

      <div className={`${classes.textBlock} ${classes.helpText}`}>
        Добро пожаловать в агентство! Сегодня вы — главные следователи. Ваша задача — не просто найти преступника, а доказать его вину, выстроив железную цепочку фактов на детективной доске. <br></br>
        План действий:<br/>
        <b>Шаг 1:</b> Нажмите на планшет и изучите материалы дела.<br/>
        <b>Шаг 2:</b> Кликая по иконкам улик, осмотрите каждую.<br/>
        <b>Шаг 3:</b> Выберите цвет нити и соедините между собой:
        <ul style={{ marginTop: 0, marginBottom: '10px' }}>
          <li><b>ЗЕЛЕНАЯ НИТЬ (Алиби):</b> Соединяй ей невиновных подозреваемых с уликами, которые доказывают их невиновность. Защити тех, кто не при делах!</li>
          <li><b>СИНЯЯ НИТЬ (Связь фактов):</b> Используй ее, чтобы соединять улики между собой (например, если одна зацепка объясняет другую).</li>
          <li><b>КРАСНАЯ НИТЬ (Обвинение):</b> Проводи ее только от настоящего преступника к тем уликам, которые неопровержимо доказывают его вину.</li>
          <li>Используйте <b>ножницы</b>, если допустили ошибки.</li>
        </ul>
        <b>Шаг 4:</b> Нажмите кнопку «Завершить расследование», если выполнили все необходимые действия.
      </div>
    </div>
  </div>
);
