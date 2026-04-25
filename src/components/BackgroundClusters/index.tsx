import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import ClustersCanvas from './ClustersCanvas';
import { MotionSvgClustersHide, MotionSvgClustersShow } from './svgs';

const BackgroundClusters = () => {
  const [isShow, setIsShow] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isShow && (
          <motion.div
            key="canvas-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <ClustersCanvas />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        title="Toggle background"
        aria-label="Toggle background"
        className="absolute top-8 right-1 m-px z-20 opacity-50 hover:opacity-100 transition duration-250 ease-out"
        onClick={() => setIsShow(prev => !prev)}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isShow ? <MotionSvgClustersShow /> : <MotionSvgClustersHide />}
        </AnimatePresence>
      </button>
    </>
  );
};

export default BackgroundClusters;
