import React from 'react';
import { AbsoluteFill } from 'remotion';

export const PhoneFrame: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          width: 480,
          height: 900,
          borderRadius: 40,
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 20px 60px rgba(0,0,0,0.25)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
