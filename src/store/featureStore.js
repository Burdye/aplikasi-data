import { create } from "zustand";

const useStore = create((set) => ({
    addNew: false,
    isDelate: false,
    edit : false,
    idEdit : 0,
    getProduct: [],
    setIsDelate: (value) => set({ isDelate: value }),
    setProduct: (value) => set({ getProduct: value }),
    setAddNew: (value) => set({ addNew: value }),
    setEdit: (value) => set({ edit: value }),
    setIdEdit: (value) => set({ idEdit: value }),

}));

export default useStore