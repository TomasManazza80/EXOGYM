import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

// Importa los videos como módulos. Webpack se encargará de darles la URL correcta.

import video2 from '../../img/video2.mp4';

 
const videoPaths = [
  video2

];

function Hero() {
  const [currentVideo, setCurrentVideo] = useState('');

  useEffect(() => {
    // Inicializa el índice en sessionStorage si no existe
    if (!sessionStorage.getItem('lastVideoIndex')) {
      sessionStorage.setItem('lastVideoIndex', -1);
    }
    
    // Obtener el índice del video guardado y asegurarnos de que sea un número
    const lastVideoIndex = parseInt(sessionStorage.getItem('lastVideoIndex'), 10);
    
    // Calcular el índice del siguiente video en la secuencia
    const nextVideoIndex = (lastVideoIndex + 1) % videoPaths.length;
    
    // Guardar el nuevo índice en sessionStorage
    sessionStorage.setItem('lastVideoIndex', nextVideoIndex);

    // Establecer el video actual en el estado del componente
    setCurrentVideo(videoPaths[nextVideoIndex]);
  }, []);
  

  return (
    <header className='hero-container'>
      {currentVideo && (
        <video className='hero-video' autoPlay loop muted playsInline>
          <source src={currentVideo} type="video/mp4" />
          Tu navegador no soporta la etiqueta de video.
        </video>
      )}
      <div className='hero-overlay'></div>
      <div className="container">
        <div className="row">
          <motion.div
            className='hero-content'
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, x: -100 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                  staggerChildren: 0.2
                }
              }
            }}
          >
            <motion.h2 
              className='hero-subtitle'
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6 }
                }
              }}
            >
              TRANSFORMA TU CUERPO
            </motion.h2>

            <motion.h1 
              className='hero-title'
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, delay: 0.2 }
                }
              }}
            >
              <span style={{ color: 'white' }}>EN</span> <span className='hero-highlight'>EXODIUM</span> <span className='hero-highlight'>GYM</span>
            </motion.h1>

            <motion.p
              className='hero-description'
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: 0.4 }
                }
              }}
            >
              En Exodium, no solo entrenas, evolucionas. Somos el mejor gimnasio de Santa Fe Capital, con entrenadores expertos, equipos de última generación y un ambiente que te impulsa a superar tus límites. ¡Tu mejor versión comienza aquí!
            </motion.p>

            <motion.div
              className='hero-buttons'
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { duration: 0.6, delay: 0.6 }
                }
              }}
            >
              <button className='hero-btn-primary'>¡Inscríbete hoy!</button>
              <button className='hero-btn-secondary'>Conoce más</button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default Hero;