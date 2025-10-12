import { toast as sonnerToast } from "sonner";

export function useToast() {
  return {
    toast: ({ title, description, variant }: { title?: string; description?: string; variant?: "destructive" | "default" }) => {
      if (variant === "destructive") {
        sonnerToast.error(title ?? "Erreur", { description });
      } else {
        sonnerToast.success(title ?? "Info", { description });
      }
    },
  };
}
