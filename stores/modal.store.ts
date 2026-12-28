import { create } from "zustand";

type ModalRegistry = {
  delete: {
    onDelete: () => void | Promise<void>;
    modalTitle?: string;
  };

  // Add more modals here:
  // confirm: {
  //   title: string;
  //   description: string;
  // };
};

type ModalType = keyof ModalRegistry;

type ModalStore = {
  modalType: ModalType | null;
  modalProps: ModalRegistry[ModalType] | null;

  openModal: <T extends ModalType>(type: T, props: ModalRegistry[T]) => void;

  closeModal: () => void;
};

export const useModalStore = create<ModalStore>((set) => ({
  modalType: null,
  modalProps: null,

  openModal: (type, props) =>
    set({
      modalType: type,
      modalProps: props,
    }),

  closeModal: () =>
    set({
      modalType: null,
      modalProps: null,
    }),
}));
