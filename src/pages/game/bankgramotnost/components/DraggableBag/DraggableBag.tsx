import { useRef, useState, useEffect } from 'react';
import { useDrag } from 'react-dnd';
import { Bag } from '../../types';
import classes from './DraggableBag.module.scss';

type DraggableBagProps = {
  bag?: Bag;
  isInSlot?: boolean;
  isCorrect?: boolean;
  disabled?: boolean;
  onDragEnd?: () => void;
  onRemove?: () => void;
};

const DraggableBag = ({
                        bag,
                        isInSlot = false,
                        isCorrect = false,
                        disabled = false,
                        onDragEnd,
                        onRemove,
                      }: DraggableBagProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const activeTouchIdRef = useRef<number | null>(null); // <-- важно
  const [isDraggingTouch, setIsDraggingTouch] = useState(false);
  const [isDraggingLocal, setIsDraggingLocal] = useState(false);

  const [{ isDragging }, drag, preview] = useDrag(() => ({
    type: 'bag',
    item: { id: bag?.id },
    end: (item, monitor) => {
      if (monitor.didDrop() && onDragEnd) onDragEnd();

      setIsDraggingLocal(false);
      removePreview();
      activeTouchIdRef.current = null;
    },
    canDrag: !disabled,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const createPreview = (x: number, y: number) => {
    if (!bag || isInSlot) return;

    // защита от дублей
    if (previewRef.current) return;

    const el = document.createElement('div');
    el.className = classes.dragPreview;

    const img = document.createElement('img');
    img.src = bag.image;
    img.alt = bag.label;
    el.appendChild(img);

    el.style.left = `${x - 25}px`;
    el.style.top = `${y - 25}px`;

    document.body.appendChild(el);
    previewRef.current = el;
  };

  const removePreview = () => {
    if (previewRef.current && document.body.contains(previewRef.current)) {
      document.body.removeChild(previewRef.current);
    }
    previewRef.current = null;
    setIsDraggingTouch(false);
  };

  const updatePreviewPosition = (x: number, y: number) => {
    if (!previewRef.current) return;
    previewRef.current.style.left = `${x - 25}px`;
    previewRef.current.style.top = `${y - 25}px`;
  };

  useEffect(() => {
    if (containerRef.current) {
      drag(containerRef.current);
      preview(containerRef.current, { captureDraggingState: true });
    }
    return () => {
      removePreview();
      activeTouchIdRef.current = null;
    };
  }, [drag, preview]);

  useEffect(() => {
    setIsDraggingLocal(isDragging || isDraggingTouch);
  }, [isDragging, isDraggingTouch]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!containerRef.current || isInSlot || disabled) return;

    // уже тащим этим элементом — игнорируем второй палец
    if (activeTouchIdRef.current !== null || isDraggingTouch) return;

    const touch = e.changedTouches[0];
    activeTouchIdRef.current = touch.identifier;

    createPreview(touch.clientX, touch.clientY);
    setIsDraggingTouch(true);
    e.preventDefault();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingTouch || activeTouchIdRef.current === null) return;

    // двигаем только по "нашему" пальцу
    const touch = Array.from(e.changedTouches).find(
      (t) => t.identifier === activeTouchIdRef.current
    );
    if (!touch) return;

    updatePreviewPosition(touch.clientX, touch.clientY);
    e.preventDefault();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (activeTouchIdRef.current === null) return;

    // завершаем только если отпустили "наш" палец
    const ended = Array.from(e.changedTouches).some(
      (t) => t.identifier === activeTouchIdRef.current
    );
    if (!ended) return;

    activeTouchIdRef.current = null;
    removePreview();
  };

  if (!bag) return null;

  return (
    <div
      ref={containerRef}
      className={`${classes.draggableContainer} 
        ${isInSlot ? classes.inSlot : ''} 
        ${isCorrect ? classes.correct : ''}
        ${disabled ? classes.disabled : ''}
        ${isDraggingLocal ? classes.dragging : ''}`}
      style={{
        opacity: isDraggingLocal ? 0 : 1,
        cursor: disabled ? 'not-allowed' : 'grab',
        touchAction: 'none',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd} // <-- полезно
    >
      <img src={bag.image} alt={bag.label} className={classes.bagImage} draggable={false} />
      {onRemove && (
        <button
          className={classes.removeButton}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};

export default DraggableBag;