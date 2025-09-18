

import type { Project } from "@/lib/types";
import { firestore } from "@/lib/firebase/client";
import { collection, getDocs } from "firebase/firestore";

export async function getProjects(): Promise<Project[]> {
    try {
        const projectsSnapshot = await getDocs(collection(firestore, "projects"));
        if (projectsSnapshot.empty) {
            return [];
        }
        return projectsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    } catch (error) {
        console.error("Error fetching projects:", error);
        return [];
    }
}
