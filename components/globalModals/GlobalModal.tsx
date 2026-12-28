"use client";

import { Dialog, Portal } from "@chakra-ui/react";
import { useModalStore } from "@/stores/modal.store";
import DeleteModal from "./modals/DeleteModal";

export default function GlobalModal() {
  const { modalType, modalProps, closeModal } = useModalStore();

  return (
    <Dialog.Root
      open={modalType !== null}
      onOpenChange={(e) => {
        if (!e.open) closeModal();
      }}
    >
      <Portal>
        <Dialog.Backdrop />

        <Dialog.Positioner>
          <Dialog.Content>
            {modalType === "delete" && modalProps && (
              <DeleteModal {...modalProps} onClose={closeModal} />
            )}
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
