import { ReactNode, useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { CaseStudy } from '../data/projects';
import { ProjectLogo } from './ProjectLogo';

interface RealPhotoFrameProps {
  project: CaseStudy;
  imagePath: string;
  imageAlt: string;
  imageClassName?: string;
  children: ReactNode;
}

export function RealPhotoFrame({
  project,
  imagePath,
  imageAlt,
  imageClassName = '',
  children,
}: RealPhotoFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imagePath, project.id]);

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border select-none"
      style={{
        containerType: 'inline-size',
        borderColor: project.palette.border,
        backgroundColor: project.palette.surface,
      }}
    >
      {!imgFailed ? (
        <div className="relative h-full w-full">
          <img
            src={imagePath}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover ${imageClassName}`.trim()}
          />
          {children}
        </div>
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
          style={{
            backgroundColor: project.palette.surfaceElevated,
            color: project.palette.ink,
          }}
        >
          <Layers className="h-8 w-8 opacity-60" aria-hidden="true" />
          <ProjectLogo
            projectId={project.id}
            inkColor={project.palette.ink}
            accentColor={project.palette.accent}
            surfaceColor={project.palette.surfaceElevated}
            className="h-16 w-16"
          />
          <span className="text-xl font-bold" style={{ fontFamily: project.artisticFontFamily }}>
            {project.brandName}
          </span>
        </div>
      )}
    </div>
  );
}
