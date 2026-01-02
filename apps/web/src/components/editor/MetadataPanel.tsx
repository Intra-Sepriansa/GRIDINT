import { Calendar, Store, StickyNote } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMetadata } from "@/store/projectSlice";

const metadataSchema = z.object({
  source: z.string().min(1, "Source is required"),
  date: z.string().min(1),
  notes: z.string().optional(),
});

type MetadataForm = z.infer<typeof metadataSchema>;

export function MetadataPanel() {
  const dispatch = useAppDispatch();
  const metadata = useAppSelector((state) => state.project.metadata);
  const form = useForm<MetadataForm>({
    resolver: zodResolver(metadataSchema),
    defaultValues: metadata,
  });

  useEffect(() => {
    form.reset(metadata);
  }, [metadata, form]);

  const onSubmit = (values: MetadataForm) => {
    dispatch(setMetadata(values));
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-2">
        <Label className="flex items-center gap-2">
          <Store className="h-4 w-4" />
          Sumber Toko
        </Label>
        <Input {...form.register("source")} placeholder="Nama toko" />
      </div>
      <div className="grid gap-2">
        <Label className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          Tanggal
        </Label>
        <Input type="date" {...form.register("date")} />
      </div>
      <div className="grid gap-2">
        <Label className="flex items-center gap-2">
          <StickyNote className="h-4 w-4" />
          Catatan
        </Label>
        <Textarea {...form.register("notes")} placeholder="Keterangan tambahan" />
      </div>
      <Button type="submit" variant="accent">
        Save Metadata
      </Button>
    </form>
  );
}
