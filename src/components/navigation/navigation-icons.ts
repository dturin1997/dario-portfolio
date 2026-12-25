import {
  UserRound,
  FileText,
  FolderKanban,
  Mail,
} from "lucide-react";

import type { NavigationId } from "@/config/navigation";

export const navigationIcons = {
  about: UserRound,
  resume: FileText,
  projects: FolderKanban,
  contact: Mail,
} satisfies Record<NavigationId, typeof UserRound>;