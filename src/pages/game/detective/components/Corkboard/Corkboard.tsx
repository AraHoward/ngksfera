import React, { useMemo, useState, useRef } from 'react';
import classes from './Corkboard.module.scss';
import { LevelData } from '../../data/levelData';
import { Connection, ActiveTool } from '../../hooks/useDetectiveLogic';

import pinImage from '../../../../../assets/img/detective/кнопкапин.png';
import boardBg from '../../../../../assets/img/detective/детективнаядоска.png';
import redThread from '../../../../../assets/img/detective/краснаянить.png';
import blueThread from '../../../../../assets/img/detective/синяянить.png';
import greenThread from '../../../../../assets/img/detective/зеленаянить.png';
import scissorsImage from '../../../../../assets/img/detective/ножницы.png';

interface CorkboardProps {
  levelData: LevelData;
  connections: Connection[];
  activeTool: ActiveTool;
  activePin: string | null;
  onPinClick: (pinId: string) => void;
  onConnect?: (fromId: string, toId: string) => void;
  onLineClick: (index: number) => void;
  onClueClick: (clueId: string) => void;
  onToolSelect: (tool: ActiveTool) => void;
}

const colorMap = {
  red: '#FF1100',
  blue: '#005EFF',
  green: '#00B333',
};

export const Corkboard: React.FC<CorkboardProps> = ({
  levelData,
  connections,
  activeTool,
  activePin,
  onPinClick,
  onConnect,
  onLineClick,
  onClueClick,
  onToolSelect,
}) => {
  const [drawingStartPin, setDrawingStartPin] = useState<string | null>(null);
  const [currentPointerPos, setCurrentPointerPos] = useState<{ x: number; y: number } | null>(null);
  const corkboardRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLImageElement>, pinId: string) => {
    if (activeTool === 'scissors') return;
    const target = e.target as HTMLElement;
    target.releasePointerCapture(e.pointerId);

    setDrawingStartPin(pinId);
    
    if (corkboardRef.current) {
      const rect = corkboardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setCurrentPointerPos({ x, y });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drawingStartPin && corkboardRef.current) {
      const rect = corkboardRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setCurrentPointerPos({ x, y });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drawingStartPin) {
      const targetElement = document.elementFromPoint(e.clientX, e.clientY);
      const pinElement = targetElement?.closest('[data-pin-id]');
      
      if (pinElement) {
        const targetPinId = pinElement.getAttribute('data-pin-id');
        if (targetPinId && targetPinId !== drawingStartPin) {
          onConnect?.(drawingStartPin, targetPinId);
        }
      }
      setDrawingStartPin(null);
      setCurrentPointerPos(null);
    }
  };

  const handlePointerCancel = () => {
    setDrawingStartPin(null);
    setCurrentPointerPos(null);
  };
  const elementsMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    levelData.suspects.forEach(s => map.set(s.id, { x: s.x, y: s.y }));
    levelData.clues.forEach(c => map.set(c.id, { x: c.x, y: c.y }));
    return map;
  }, [levelData]);

  return (
    <div className={classes.corkboardContainer}>
      <div 
        ref={corkboardRef}
        className={classes.corkboard} 
        style={{ backgroundImage: `url(${boardBg})`, touchAction: 'none' }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
      >
        <svg className={classes.svgOverlay}>
          {connections.map((conn, idx) => {
            const from = elementsMap.get(conn.from);
            const to = elementsMap.get(conn.to);
            if (!from || !to) return null;

            return (
              <line
                key={`${conn.from}-${conn.to}-${idx}`}
                x1={`${from.x}%`}
                y1={`${from.y}%`}
                x2={`${to.x}%`}
                y2={`${to.y}%`}
                stroke={colorMap[conn.color]}
                strokeWidth="8"
                strokeLinecap="round"
                className={activeTool === 'scissors' ? classes.lineDeletable : classes.line}
                onClick={() => onLineClick(idx)}
              />
            );
          })}

          {drawingStartPin && currentPointerPos && elementsMap.has(drawingStartPin) && (
            <line
              x1={`${elementsMap.get(drawingStartPin)!.x}%`}
              y1={`${elementsMap.get(drawingStartPin)!.y}%`}
              x2={`${currentPointerPos.x}%`}
              y2={`${currentPointerPos.y}%`}
              stroke={colorMap[activeTool === 'scissors' ? 'red' : activeTool]}
              strokeWidth="8"
              strokeLinecap="round"
              style={{ pointerEvents: 'none' }}
            />
          )}
        </svg>

        {levelData.suspects.map(suspect => (
          <div
            key={suspect.id}
            className={classes.nodeContainer}
            style={{ left: `${suspect.x}%`, top: `${suspect.y}%` }}
          >
            <div className={classes.polaroidCard}>
              <img src={suspect.image} alt={suspect.name} className={classes.photoImage} />
            </div>
            <img 
              src={pinImage} 
              alt="pin" 
              data-pin-id={suspect.id}
              className={`${classes.pinImg} ${drawingStartPin === suspect.id || activePin === suspect.id ? classes.activePin : ''}`}
              onPointerDown={(e) => handlePointerDown(e, suspect.id)}
              onClick={() => onPinClick(suspect.id)}
            />
          </div>
        ))}

        {levelData.clues.map(clue => (
          <div
            key={clue.id}
            className={classes.nodeContainer}
            style={{ left: `${clue.x}%`, top: `${clue.y}%` }}
          >
            <div className={classes.polaroidCardClue} onClick={() => onClueClick(clue.id)}>
              <img src={clue.image} alt="clue" className={classes.clueImage} />
            </div>
            <img 
              src={pinImage} 
              alt="pin" 
              data-pin-id={clue.id}
              className={`${classes.pinImg} ${drawingStartPin === clue.id || activePin === clue.id ? classes.activePin : ''}`}
              onPointerDown={(e) => handlePointerDown(e, clue.id)}
              onClick={() => onPinClick(clue.id)}
            />
          </div>
        ))}

        <div className={classes.toolbarRight}>
          <img 
            src={blueThread} 
            className={`${classes.toolImg} ${activeTool === 'blue' ? classes.activeTool : ''}`} 
            onClick={() => onToolSelect('blue')} 
          />
          <img 
            src={redThread} 
            className={`${classes.toolImg} ${activeTool === 'red' ? classes.activeTool : ''}`} 
            onClick={() => onToolSelect('red')} 
          />
          <img 
            src={greenThread} 
            className={`${classes.toolImg} ${activeTool === 'green' ? classes.activeTool : ''}`} 
            onClick={() => onToolSelect('green')} 
          />
          <img 
            src={scissorsImage} 
            className={`${classes.toolImg} ${activeTool === 'scissors' ? classes.activeTool : ''}`} 
            onClick={() => onToolSelect('scissors')} 
            style={{ transform: 'rotate(-20deg)', width: '100px', marginTop: '10px', }}
          />
        </div>
      </div>
    </div>
  );
};
