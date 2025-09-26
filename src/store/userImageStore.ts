import { create } from "zustand";
import { persist } from "zustand/middleware";

// Defining the shape of a single image object
export interface Image {
      id: number;
      name: string;
      size: number;
      src: string | null;
      createdAt: Date
}
// Defining the shape of the Zustand store's state and actions
interface ImageStore {
      images: Image[];
      addImage: (image: Image) => void;
      deleteImage: (id: number) => void
}

// Creating the Zustand store with the persist middleware
export const useImageStore = create<ImageStore>()(persist(
      (set) => ({
            images: [],
            addImage: (payload) => set((state) => ({
                  images: [...state.images, payload],
            })),
            deleteImage: (id) => set((state) => ({
                  images: state.images.filter(image => image.id !== id)
            }))
      }),
      { name: "image_store" }
))