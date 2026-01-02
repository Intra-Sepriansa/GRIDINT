import { ImageIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useGetAssetsQuery } from "@/store/api";

type AssetSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInsertAsset: (src: string, name: string) => void;
};

export function AssetSheet({ open, onOpenChange, onInsertAsset }: AssetSheetProps) {
  const { data: assets = [] } = useGetAssetsQuery();
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Asset Library</SheetTitle>
          <SheetDescription>Select an asset to drop into the canvas.</SheetDescription>
        </SheetHeader>
        <div className="mt-6 grid gap-4">
          {assets.length === 0 && (
            <div className="rounded-xl border border-dashed border-ink/20 p-6 text-center text-sm text-ink/60">
              Upload assets to see them here.
            </div>
          )}
          {assets.map((asset) => (
            <div key={asset.id} className="flex items-center gap-4 rounded-xl border border-ink/10 bg-white/70 p-3">
              <div className="h-16 w-16 overflow-hidden rounded-lg bg-ink/5">
                <img
                  src={`${apiUrl}${asset.path}`}
                  alt={asset.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold">{asset.name}</p>
                <p className="text-xs text-ink/60">{asset.mimeType}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onInsertAsset(`${apiUrl}${asset.path}`, asset.name)}
              >
                <ImageIcon className="h-4 w-4" />
                Add
              </Button>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
