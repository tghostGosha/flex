'use client'
import {
  IVideoComponentProps
} from "@/components/ui/video/VideoComponents.types";
import React, {FC} from "react";
import styles from './VideoComponnet.module.scss'
import clsx from "clsx";

const VideoComponent: FC<IVideoComponentProps> = ({
                                                    src,
                                                    poster,
                                                    type = "video/webm",
                                                    alt = 'video',
                                                    className = '',
                                                    autoPlay = true,
                                                    loop = false,
                                                    muted = true,
                                                  }) => {
  const isWebM = src.toLowerCase().endsWith('.webm');
  const isMP4 = src.toLowerCase().endsWith('.mp4');

  if (!isWebM && !isMP4) {
    return null;
  }

  const handleError = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    console.error(`Failed to load video: ${src}`, e);
  };

  return (
    <div className={clsx('relative w-full h-full', className)}>
      <video
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        className={styles.video}
        playsInline
        onError={handleError}
      >
        <source
          src={src}
          type="video/mp4"
        />

      </video>
    </div>
  );
};

export default VideoComponent;