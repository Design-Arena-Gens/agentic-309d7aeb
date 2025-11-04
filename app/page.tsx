'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const createParticle = (e: React.MouseEvent) => {
    const newParticle = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
    };
    setParticles((prev) => [...prev, newParticle]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
    }, 1000);
  };

  return (
    <div className={styles.container} onClick={createParticle}>
      <div
        className={styles.cursor}
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />

      {particles.map((particle) => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
          }}
        />
      ))}

      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to <span className={styles.gradient}>Interactive Space</span>
        </h1>

        <p className={styles.description}>
          Click anywhere to create particles • Move your mouse to see the magic
        </p>

        <div className={styles.cards}>
          <div className={styles.card}>
            <h2>🎨 Creative</h2>
            <p>Beautiful animations and smooth interactions</p>
          </div>

          <div className={styles.card}>
            <h2>⚡ Fast</h2>
            <p>Built with Next.js for optimal performance</p>
          </div>

          <div className={styles.card}>
            <h2>🚀 Modern</h2>
            <p>Using the latest web technologies</p>
          </div>
        </div>

        <div className={styles.interactive}>
          <button
            className={styles.button}
            onClick={(e) => {
              e.stopPropagation();
              setCounter(counter + 1);
            }}
          >
            Click me! ({counter})
          </button>
        </div>

        <div className={styles.floatingShapes}>
          <div className={`${styles.shape} ${styles.shape1}`}></div>
          <div className={`${styles.shape} ${styles.shape2}`}></div>
          <div className={`${styles.shape} ${styles.shape3}`}></div>
        </div>
      </main>
    </div>
  );
}
