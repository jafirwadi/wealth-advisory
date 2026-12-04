import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type SuccessDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children?: ReactNode;
  action?: ReactNode;
};

/** One consistent confirmation for every form on the site. */
export function SuccessDialog({ open, onOpenChange, title, description, children, action }: SuccessDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card p-0 sm:max-w-lg">
        <div className="border-t-2 border-gold p-7 sm:p-9">
          <DialogHeader className="text-left">
            <span className="mb-4 inline-flex size-11 items-center justify-center rounded-full border border-gold text-gold-deep">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <DialogTitle className="font-serif text-3xl leading-tight font-medium">{title}</DialogTitle>
            <DialogDescription className="pt-1 text-base leading-relaxed text-muted-foreground">
              {description}
            </DialogDescription>
          </DialogHeader>
          {children ? <div className="mt-6">{children}</div> : null}
          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Please note: online form delivery has not yet been connected for this website. Your details
            were checked and kept in this browser session only; nothing has been transmitted, stored or
            emailed.
          </p>
          <DialogFooter className="mt-6 flex-col gap-3 sm:flex-row sm:justify-start">
            {action}
            <Button variant={action ? "outline" : "default"} onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SummaryList({ rows }: { rows: Array<{ label: string; value: string }> }) {
  return (
    <dl className="divide-y divide-border border-y border-border text-sm">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 py-2.5">
          <dt className="text-muted-foreground">{row.label}</dt>
          <dd className="break-words">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
