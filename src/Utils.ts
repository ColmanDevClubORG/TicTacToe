import { toast } from "react-toastify";

export const notify = (message: string, autoClose?: number) =>
  toast(message, {
    position: "top-center",
    autoClose: autoClose || 2500,
  });
