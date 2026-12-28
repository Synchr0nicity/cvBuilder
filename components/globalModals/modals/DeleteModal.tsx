"use client";

import { Button, Dialog, Flex } from "@chakra-ui/react";

type DeleteModalProps = {
  onClose: () => void;
  onDelete: () => void | Promise<void>;
  modalTitle?: string;
  isDeleting?: boolean;
};

const DeleteModal = ({
  onClose,
  onDelete,
  modalTitle,
  isDeleting = false,
}: DeleteModalProps) => {
  const handleDelete = async () => {
    try {
      await onDelete();
      onClose();
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  return (
    <>
      <Dialog.Header>
        <Dialog.Title>
          {modalTitle ?? "Are you sure you want to delete this resume?"}
        </Dialog.Title>
      </Dialog.Header>

      <Dialog.Body>This is a permanent action.</Dialog.Body>

      <Dialog.Footer>
        <Flex gap="8px">
          <Button
            onClick={handleDelete}
            loading={isDeleting}
            disabled={isDeleting}
          >
            DELETE
          </Button>

          <Button onClick={onClose} disabled={isDeleting}>
            CANCEL
          </Button>
        </Flex>
      </Dialog.Footer>
    </>
  );
};

export default DeleteModal;
