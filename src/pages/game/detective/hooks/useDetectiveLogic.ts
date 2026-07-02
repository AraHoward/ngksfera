import { useState, useCallback } from 'react';

export type ToolColor = 'red' | 'blue' | 'green';
export type ActiveTool = ToolColor | 'scissors';

export interface Connection {
  from: string;
  to: string;
  color: ToolColor;
}

export const useDetectiveLogic = () => {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [activeTool, setActiveTool] = useState<ActiveTool>('red');
  const [activePin, setActivePin] = useState<string | null>(null);

  const handleToolSelect = useCallback((tool: ActiveTool) => {
    setActiveTool(tool);
    setActivePin(null);
  }, []);

  const resetState = useCallback(() => {
    setConnections([]);
    setActivePin(null);
    setActiveTool('red');
  }, []);

  const handleConnect = useCallback((fromId: string, toId: string) => {
    if (activeTool === 'scissors') return;
    if (fromId === toId) return;
    if (fromId.startsWith('s') && toId.startsWith('s')) return;
    if (activeTool === 'blue' && (!fromId.startsWith('c') || !toId.startsWith('c'))) return;
    if (activeTool === 'green' && !((fromId.startsWith('s') && toId.startsWith('c')) || (fromId.startsWith('c') && toId.startsWith('s')))) return;
    if (activeTool === 'red' && !((fromId.startsWith('s') && toId.startsWith('c')) || (fromId.startsWith('c') && toId.startsWith('s')))) return;
    
    const isDuplicate = connections.some(
      (c) =>
        (c.from === fromId && c.to === toId) ||
        (c.from === toId && c.to === fromId)
    );

    if (!isDuplicate) {
      setConnections((prev) => [
        ...prev,
        { from: fromId, to: toId, color: activeTool },
      ]);
    }
  }, [activeTool, connections]);

  const handlePinClick = useCallback(
    (pinId: string) => {
      if (activeTool === 'scissors') {
        return;
      }

      if (!activePin) {
        setActivePin(pinId);
      } else {
        if (activePin !== pinId) {
          if (activePin.startsWith('s') && pinId.startsWith('s')) {
            setActivePin(null);
            return;
          }
          if (activeTool === 'blue' && (!activePin.startsWith('c') || !pinId.startsWith('c'))) {
            setActivePin(null);
            return;
          }
          if (activeTool === 'green' && !((activePin.startsWith('s') && pinId.startsWith('c')) || (activePin.startsWith('c') && pinId.startsWith('s')))) {
            setActivePin(null);
            return;
          }
          if (activeTool === 'red' && !((activePin.startsWith('s') && pinId.startsWith('c')) || (activePin.startsWith('c') && pinId.startsWith('s')))) {
            setActivePin(null);
            return;
          }

          const isDuplicate = connections.some(
            (c) =>
              (c.from === activePin && c.to === pinId) ||
              (c.from === pinId && c.to === activePin)
          );

          if (!isDuplicate) {
            setConnections((prev) => [
              ...prev,
              { from: activePin, to: pinId, color: activeTool },
            ]);
          }
        }
        setActivePin(null);
      }
    },
    [activePin, activeTool, connections]
  );

  const handleLineClick = useCallback(
    (indexToRemove: number) => {
      if (activeTool === 'scissors') {
        setConnections((prev) => prev.filter((_, i) => i !== indexToRemove));
      }
    },
    [activeTool]
  );

  const validateConnections = useCallback(
    (correctConnections: Connection[]) => {
      if (connections.length !== correctConnections.length) {
        return false;
      }

      const isMatch = (c1: Connection, c2: Connection) => {
        const nodesMatch =
          (c1.from === c2.from && c1.to === c2.to) ||
          (c1.from === c2.to && c1.to === c2.from);
        return nodesMatch && c1.color === c2.color;
      };

      const allCorrectMatched = correctConnections.every((correct) =>
        connections.some((playerConn) => isMatch(correct, playerConn))
      );

      return allCorrectMatched;
    },
    [connections]
  );

  const resetGame = useCallback(() => {
    setConnections([]);
    setActivePin(null);
    setActiveTool('red');
  }, []);

  return {
    connections,
    activeTool,
    activePin,
    handleToolSelect,
    handlePinClick,
    handleConnect,
    handleLineClick,
    validateConnections,
    resetState,
    resetGame,
  };
};
