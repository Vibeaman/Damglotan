import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";
export function Lightbox({ images, index, onIndex, alt }: { images: string[]; index: number | null; onIndex: (i: number | null) => void; alt: string }) {
  const open = index !== null;
  const i = index ?? 0;
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onIndex(null)}>
      <DialogContent className="max-w-5xl border-0 bg-navy p-2">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img src={images[i]} alt={`${alt} ${i + 1}`} className="max-h-[80vh] w-full rounded-xl object-contain" />
        {images.length > 1 && (
          <div className="flex items-center justify-between px-2 pb-1 text-navy-foreground">
            <button aria-label="Previous photo" className="grid size-11 place-items-center rounded-full hover:bg-primary" onClick={() => onIndex((i - 1 + images.length) % images.length)}><ChevronLeft /></button>
            <span className="text-sm">{i + 1} / {images.length}</span>
            <button aria-label="Next photo" className="grid size-11 place-items-center rounded-full hover:bg-primary" onClick={() => onIndex((i + 1) % images.length)}><ChevronRight /></button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
