import { FileDown, FileImage, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ExportMenuProps = {
  onExport: (format: "png" | "jpg" | "pdf") => void;
};

export function ExportMenu({ onExport }: ExportMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="accent">
          <FileDown className="h-4 w-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => onExport("png")}>
          <FileImage className="h-4 w-4" />
          PNG (high quality)
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onExport("jpg")}>
          <FileImage className="h-4 w-4" />
          JPG (small size)
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => onExport("pdf")}>
          <FileText className="h-4 w-4" />
          PDF (report ready)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
