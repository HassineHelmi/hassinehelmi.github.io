'use client';

import Image from 'next/image';
import { X } from 'lucide-react';
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from './liquid-glass/glass-dialog';

type ScreenshotViewerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  src: string;
  alt: string;
};

/** A project's full screenshot on a pane of glass. Loaded the first time one is opened. */
export default function ScreenshotViewer({ open, onOpenChange, title, src, alt }: ScreenshotViewerProps) {
  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent className="w-[min(72rem,calc(100%-1.5rem))]! gap-3! px-3! pt-3! pb-3!" dim={0.45}>
        <div className="flex items-center justify-between gap-3 pl-2">
          <GlassDialogTitle>{title}</GlassDialogTitle>
          <GlassDialogClose aria-label="Close" className="size-10! px-0!">
            <X aria-hidden />
          </GlassDialogClose>
        </div>
        <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-[26px] bg-white">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1200}
            sizes="(min-width: 1200px) 72rem, 100vw"
            className="h-auto w-full"
          />
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}
