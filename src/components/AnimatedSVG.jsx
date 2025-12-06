'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function AdvancedSVGAnimation() {
  const containerRef = useRef(null);

  useGSAP(() => {
    // Create master timeline with defaults
    const tl = gsap.timeline({
      defaults: { 
        duration: 1.2, 
        ease: 'power2.inOut' 
      },
      repeat: -1, // infinite loop
      repeatDelay: 2,
      yoyo: false
    });

    // Get all paths
    const paths = gsap.utils.toArray('.animated-path');
    
    // Set initial stroke properties for all paths
    paths.forEach(path => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 0
      });
    });

    // Complex animation sequence (10+ seconds)
    tl
      // Phase 1: Draw main circle (0-2s)
      .to('#circle', {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 2,
        ease: 'power1.inOut'
      }, 0)
      
      // Phase 2: Draw connecting lines with stagger (2-4s)
      .to('.connector-line', {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 1.5,
        stagger: 0.3,
        ease: 'expo.out'
      }, 2)
      
      // Phase 3: Spiral animation (4-6.5s)
      .to('#spiral', {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 2.5,
        ease: 'sine.inOut'
      }, 4)
      
      // Phase 4: Wave paths with morphing effect (6.5-9s)
      .to('.wave-path', {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 1.2,
        stagger: {
          each: 0.4,
          from: 'center'
        },
        ease: 'back.out(1.7)'
      }, 6.5)
      
      // Phase 5: Dots appear along paths (9-10.5s)
      .to('.dot', {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.15,
        ease: 'elastic.out(1, 0.5)'
      }, 9)
      
      // Phase 6: Glow effect pulse (10.5-12s)
      .to('.animated-path', {
        strokeWidth: 6,
        duration: 0.8,
        ease: 'power2.inOut',
        yoyo: true,
        repeat: 1
      }, 10.5)
      
      // Phase 7: Color shift (12-13s)
      .to('#circle', {
        stroke: '#ec4899',
        duration: 1,
        ease: 'none'
      }, 12)
      .to('.wave-path', {
        stroke: '#8b5cf6',
        duration: 1,
        ease: 'none'
      }, 12)
      
      // Phase 8: Fade out before repeat (13-14s)
      .to('.animated-path, .dot', {
        opacity: 0,
        strokeDashoffset: (i, target) => target.getTotalLength?.() || 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power2.in'
      }, 13);

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="min-h-screen flex items-center justify-center bg-gray-900">
      <svg 
        width="600" 
        height="600" 
        viewBox="0 0 600 600"
        className="w-full max-w-2xl"
      >
        {/* Main circle */}
        <circle
          id="circle"
          cx="300"
          cy="300"
          r="150"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="3"
          classNameme="animated-path"
        />
        
        {/* Connector lines radiating from center */}
        <line x1="300" y1="300" x2="450" y2="300" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="406" y2="406" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="300" y2="450" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="194" y2="406" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="150" y2="300" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="194" y2="194" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="300" y2="150" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        <line x1="300" y1="300" x2="406" y2="194" stroke="#10b981" strokeWidth="2" className="animated-path connector-line" />
        
        {/* Spiral path */}
        <path
          id="spiral"
          d="M300,300 Q350,250 400,300 T450,400 Q400,450 300,450 T150,400 Q100,300 150,200 T300,100 Q450,100 550,200"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="3"
          className="animated-path"
        />
        
        {/* Wave paths */}
        <path
          d="M100,300 Q150,250 200,300 T300,300 T400,300 T500,300"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
          className="animated-path wave-path"
        />
        <path
          d="M100,320 Q150,370 200,320 T300,320 T400,320 T500,320"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
          className="animated-path wave-path"
        />
        <path
          d="M100,340 Q150,290 200,340 T300,340 T400,340 T500,340"
          fill="none"
          stroke="#06b6d4"
          strokeWidth="2"
          className="animated-path wave-path"
        />
        
        {/* Dots at key positions */}
        <circle cx="450" cy="300" r="8" fill="#10b981" classNameme="dot" style={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="406" cy="406" r="8" fill="#10b981" className="dot" stylele={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="300" cy="450" r="8" fill="#10b981" className="dot" stylele={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="194" cy="406" r="8" fill="#10b981" classNameme="dot" style={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="150" cy="300" r="8" fill="#10b981" className="dot" stylele={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="194" cy="194" r="8" fill="#10b981" classNameme="dot" style={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="300" cy="150" r="8" fill="#10b981" className="dot" stylele={{ opacity: 0, transform: 'scale(0)' }} />
        <circle cx="406" cy="194" r="8" fill="#10b981" classNameme="dot" style={{ opacity: 0, transform: 'scale(0)' }} />
      </svg>
    </div>
  );
}
