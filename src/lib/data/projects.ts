
import type { Project } from "@/lib/types";
import { firestore } from "@/lib/firebase/server";

export async function getProjects(): Promise<Project[]> {
    if (!firestore) {
        console.error("Firestore not initialized on the server.");
        return [];
    }
    try {
        const projectsSnapshot = await firestore.collection("projects").get();
        if (projectsSnapshot.empty) {
            return [];
        }
        return projectsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
    } catch (error) {
        console.error("Error fetching projects:", error);
        return [];
    }
}
