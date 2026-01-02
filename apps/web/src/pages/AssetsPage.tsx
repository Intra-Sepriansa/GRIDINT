import { useState } from "react";
import { ImagePlus, Tag, UploadCloud } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useGetAssetsQuery, useUploadAssetMutation } from "@/store/api";

export function AssetsPage() {
  const { data: assets = [] } = useGetAssetsQuery();
  const [uploadAsset] = useUploadAssetMutation();
  const [tags, setTags] = useState("");
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("tags", tags);
    await uploadAsset(formData);
    event.target.value = "";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white/80 p-6 shadow-soft surface-grid animate-fade-up md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold">Asset Library</h2>
          <p className="text-sm text-ink/60">Upload, tag, and reuse images across reports.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm">
            <Tag className="h-4 w-4 text-ink/60" />
            <Input
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              className="h-8 w-48 border-none bg-transparent p-0 shadow-none focus-visible:ring-0"
              placeholder="tags: promo, store"
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-sand shadow-soft">
            <UploadCloud className="h-4 w-4" />
            Upload Asset
            <input type="file" className="hidden" onChange={handleUpload} />
          </label>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-ink/20 bg-white/70 p-10 text-center">
            <ImagePlus className="mx-auto h-10 w-10 text-ink/40" />
            <p className="mt-4 text-sm text-ink/60">No assets yet. Upload images to start.</p>
          </div>
        )}
        {assets.map((asset) => (
          <div
            key={asset.id}
            className="overflow-hidden rounded-2xl border border-ink/10 bg-white/80 shadow-soft transition hover:-translate-y-1"
          >
            <div className="h-44 w-full bg-ink/5">
              <img src={`${apiUrl}${asset.path}`} alt={asset.name} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold">{asset.name}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(asset.tags || []).map((tag) => (
                  <Badge key={tag} variant="ghost">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
