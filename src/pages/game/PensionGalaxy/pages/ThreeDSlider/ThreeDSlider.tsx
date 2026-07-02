import React, { useState, useRef, useEffect } from 'react';
import SliderItem from '../../components/SliderItem';
import './ThreeDSlider.css';
import { Persons } from '../../Date';
import { Button } from '../../../../../components/Button/Button';
import { RoutesEnum } from '../../../../../app/routes';
import { useNavigate } from 'react-router-dom';
import classes from '../PagePerson/PagePerson.module.scss';

const ThreeDSlider = ({ switchPage, selectPerson, passedCard }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [initialAnimation, setInitialAnimation] = useState(true);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [currentX, setCurrentX] = useState(-16);
  const [currentY, setCurrentY] = useState(0);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setInitialAnimation(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!sliderRef.current) return;

    sliderRef.current.style.animation = autoRotate
      ? 'autoRun 30s linear infinite'
      : 'none';
  }, [autoRotate]);

  const isButtonTarget = (e: TouchEvent) =>
    (e.target as HTMLElement)?.closest('button');

  const touchStart = (e: TouchEvent) => {
    if (isButtonTarget(e)) return;

    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);

    if (sliderRef.current) {
      sliderRef.current.style.animation = 'none';
    }
    setAutoRotate(false);
  };

  const touchMove = (e: TouchEvent) => {
    if (!isDragging || isButtonTarget(e)) return;

    e.preventDefault(); // ❗ только тут

    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;

    setCurrentX(prev => prev + dx * 0.2);
    setCurrentY(prev => Math.max(-60, Math.min(30, prev + dy * 0.1)));

    if (sliderRef.current) {
      sliderRef.current.style.transform = `
        perspective(1000px)
        rotateX(${currentY}deg)
        rotateY(${currentX}deg)
      `;
    }

    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);
  };

  const touchEnd = () => {
    setIsDragging(false);
    setAutoRotate(true);
  };

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;

    banner.addEventListener('touchstart', touchStart, { passive: false });
    banner.addEventListener('touchmove', touchMove, { passive: false });
    banner.addEventListener('touchend', touchEnd);

    return () => {
      banner.removeEventListener('touchstart', touchStart);
      banner.removeEventListener('touchmove', touchMove);
      banner.removeEventListener('touchend', touchEnd);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging, currentX, currentY]);

  const clickCard = (id: number) => {
    switchPage();
    selectPerson(id);
  };

  return (
    <>
      {/* 🔥 TOUCH-КОНТЕЙНЕР */}
      <div className="banner" ref={bannerRef}>
        <div
          className={`slider ${initialAnimation ? 'initial' : ''}`}
          ref={sliderRef}
        >
          {Persons.map(person => (
            <SliderItem
              key={person.id}
              imageUrl={person.img}
              position={person.id}
              initial={initialAnimation}
              name={person.name}
              switchPage={() => clickCard(person.id)}
              passedCard={passedCard[person.id] || false}
            />
          ))}
        </div>
      </div>

      {/* ✅ КНОПКА ВНЕ banner — КЛИКАБЕЛЬНА ВСЕГДА */}
      <Button
        className={classes.backBtn}
        bgColor="pink"
        type="type1v2"
        onClick={() => {
          localStorage.setItem('fromGame', 'true');
          navigate(RoutesEnum.ECONOMIST);
        }}
      >
        НАЗАД
      </Button>
    </>
  );
};

export default ThreeDSlider;