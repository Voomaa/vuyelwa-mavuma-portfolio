import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Detail {
  title: string;
  description: string;
  items?: string[];
  image?: string;
  sample?: boolean;
}

export function DetailModal({ detail, onClose }: { detail: Detail | null; onClose: () => void }) {
  return (
    <Dialog.Root
      open={detail !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="modal-backdrop" />
        <Dialog.Content className="editorial-modal">
          <Dialog.Close asChild>
            <Button variant="ghost" size="icon" className="modal-close" aria-label="Close details">
              <X />
            </Button>
          </Dialog.Close>
          {detail?.image && (
            <img
              className="modal-image"
              src={detail.image}
              alt="Temporary editorial project imagery"
              width={1024}
              height={1280}
            />
          )}
          <Dialog.Title className="modal-title">{detail?.title}</Dialog.Title>
          <Dialog.Description className="modal-description">
            {detail?.description}
          </Dialog.Description>
          {detail?.items && (
            <ul className="modal-items">
              {detail.items.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {detail?.sample && (
            <p className="sample-note">
              Editorial sample imagery. Original project photographs and details coming soon.
            </p>
          )}
          <Button variant="editorial" asChild className="mt-6">
            <a href="#contact" onClick={onClose}>
              LET’S TALK <ArrowUpRight />
            </a>
          </Button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
