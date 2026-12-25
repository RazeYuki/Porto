'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function DetailDialog({ trigger, children }) {
  const { lang } = useLanguage();
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay data-lenis-prevent="" className="detail-overlay">
          <Dialog.Content data-lenis-prevent="" className="detail-panel">
            <div className="sticky top-3 z-10 ml-auto mr-3 h-0 w-10">
              <Dialog.Close className="grid size-10 place-items-center rounded-full border border-border-primary bg-primary-bg text-primary-text shadow-sm" aria-label={lang === 'ID' ? 'Tutup' : 'Close'}>
                <X size={19} />
              </Dialog.Close>
            </div>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
