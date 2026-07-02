import { useRef, useState, useEffect } from 'react';
import { useDrag } from 'react-dnd';
import { Bag } from '../../types';
import classes from './DraggableBag.module.scss';

type DraggableBagProps = {
  bag?: Bag;
  onRemove?: () => void;
  isInSlot?: boolean;
};

const DraggableBag = ({ bag, onRemove, isInSlot = false }: DraggableBagProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const [isDraggingTouch, setIsDraggingTouch] = useState(false);

  // Фикс проблемы “раздвоения” при втором пальце:
  // запоминаем палец, который начал перетаскивание, и игнорируем остальные
  const activeTouchIdRef = useRef<number | null>(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'bag',
    item: { id: bag?.id },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
    end: () => {
      removePreview();
    },
  }));

  const createPreview = (x: number, y: number) => {
    if (!bag || isInSlot) return;

    // не создаём второе превью, если уже есть
    if (previewRef.current) return;

    const preview = document.createElement('div');
    preview.className = classes.dragPreview;

    const img = document.createElement('img');
    img.src = bag.image;
    img.alt = bag.label;
    preview.appendChild(img);

    // важно: у вас в CSS уже transform: translate(-50%, -50%),
    // поэтому ставим координаты прямо в точку пальца
    preview.style.left = `${x}px`;
    preview.style.top = `${y}px`;

    document.body.appendChild(preview);
    previewRef.current = preview;
  };

  const removePreview = () => {
    if (previewRef.current && document.body.contains(previewRef.current)) {
      document.body.removeChild(previewRef.current);
    }
    previewRef.current = null;

    setIsDraggingTouch(false);
    activeTouchIdRef.current = null;
  };

  const updatePreviewPosition = (x: number, y: number) => {
    if (!previewRef.current) return;
    previewRef.current.style.left = `${x}px`;
    previewRef.current.style.top = `${y}px`;
  };

  useEffect(() => {
    return () => {
      removePreview();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  drag(containerRef);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!containerRef.current || isInSlot || !bag) return;

    // если уже тянем одним пальцем — любые новые касания игнорируем
    if (activeTouchIdRef.current !== null) return;

    // стартуем только с одним пальцем
    if (e.touches.length !== 1) return;

    const touch = e.touches[0];
    activeTouchIdRef.current = touch.identifier;

    createPreview(touch.clientX, touch.clientY);
    setIsDraggingTouch(true);

    e.preventDefault();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingTouch || activeTouchIdRef.current === null) return;

    // двигаем только “наш” палец (тот, который начал drag)
    const touch = Array.from(e.touches).find(
      (t) => t.identifier === activeTouchIdRef.current
    );
    if (!touch) return;

    updatePreviewPosition(touch.clientX, touch.clientY);
    e.preventDefault();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (activeTouchIdRef.current === null) return;

    // завершаем только если поднялся именно “наш” палец
    const endedOurFinger = Array.from(e.changedTouches).some(
      (t) => t.identifier === activeTouchIdRef.current
    );

    if (endedOurFinger) removePreview();
  };

  if (!bag) return null;

  return (
    <div
      ref={containerRef}
      className={`${classes.draggableContainer} ${isInSlot ? classes.inSlot : ''}`}
      style={{
        opacity: isDragging || isDraggingTouch ? 0 : 1,
        touchAction: 'none',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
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