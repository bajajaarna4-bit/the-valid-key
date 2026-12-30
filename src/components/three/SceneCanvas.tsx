import React, { Component, Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { isWebGLAvailable } from '../../utils/webgl';
import { usePlayback } from '../../context/PlaybackContext';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SceneCanvasProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  cameraPos?: [number, number, number];
  className?: string;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  children,
  fallback,
  cameraPos = [0, 0.5, 5.5],
  className = '',
}) => {
  const { reducedMotion } = usePlayback();
  const webglOk = useMemo(() => isWebGLAvailable(), []);

  if (!webglOk || reducedMotion) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className={`h-full w-full ${className}`}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: cameraPos, fov: 48 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            {children}
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
};
