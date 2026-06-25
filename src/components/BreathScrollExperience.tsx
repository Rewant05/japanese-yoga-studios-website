import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const BreathScrollExperience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const text3Ref = useRef<HTMLHeadingElement>(null);
  const text4Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(text1Ref.current, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const buildTimeline = (pin: boolean) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: pin ? 'top top' : 'top 70%',
            end: pin ? '+=1800' : 'bottom 35%',
            pin,
            scrub: pin ? 0.8 : 0.5,
            anticipatePin: pin ? 1 : 0,
            invalidateOnRefresh: true,
          },
        });

        tl.to(circleRef.current, { scale: 1.5, opacity: 0.8, duration: 2 })
          .to(text1Ref.current, { opacity: 1, y: 0, duration: 1 }, '<')
          .to(text1Ref.current, { opacity: 0, y: -20, duration: 1 }, '>1')
          .to(circleRef.current, { scale: 1.6, opacity: 0.9, duration: 1 })
          .to(text2Ref.current, { opacity: 1, y: 0, duration: 1 }, '<')
          .to(text2Ref.current, { opacity: 0, y: -20, duration: 1 }, '>0.5')
          .to(circleRef.current, { scale: 0.8, opacity: 0.6, duration: 2 })
          .to(text3Ref.current, { opacity: 1, y: 0, duration: 1 }, '<')
          .to(text3Ref.current, { opacity: 0, y: -20, duration: 1 }, '>1')
          .to(circleRef.current, { scale: 1, opacity: 0.55, duration: 1 })
          .to(text4Ref.current, { opacity: 1, y: 0, duration: 1 }, '<');
      };

      gsap.set([text1Ref.current, text2Ref.current, text3Ref.current, text4Ref.current], {
        opacity: 0,
        y: 20,
      });

      const media = gsap.matchMedia();
      media.add('(min-width: 768px)', () => buildTimeline(true));
      media.add('(max-width: 767px)', () => buildTimeline(false));

      return () => media.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const textStyle: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 'min(90vw, 720px)',
    transform: 'translate(-50%, -50%)',
    opacity: 0,
    fontSize: 'clamp(2rem, 5vw, 4rem)',
    fontFamily: 'var(--font-serif)',
    color: 'var(--color-text-charcoal)',
    textAlign: 'center',
    letterSpacing: '0.08em',
    willChange: 'transform, opacity',
  };

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100svh',
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-bg-ivory)',
      }}
    >
      <div
        ref={circleRef}
        style={{
          width: 'clamp(8rem, 30vmin, 20rem)',
          height: 'clamp(8rem, 30vmin, 20rem)',
          borderRadius: '50%',
          backgroundColor: 'var(--color-bg-sand)',
          opacity: 0.55,
          transform: 'translateZ(0)',
          willChange: 'transform, opacity',
        }}
      />

      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <h2 ref={text1Ref} style={textStyle}>吸う</h2>
        <h2 ref={text2Ref} style={textStyle}>止める</h2>
        <h2 ref={text3Ref} style={textStyle}>吐く</h2>
        <h2 ref={text4Ref} style={textStyle}>整える</h2>
      </div>
    </section>
  );
};
