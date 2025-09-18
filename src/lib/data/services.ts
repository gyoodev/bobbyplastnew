import { firestore } from "@/lib/firebase/server";
import type { Service } from "@/lib/types";

export async function getServices(): Promise<Service[]> {
    if (!firestore) {
        console.error("Firestore not initialized on the server.");
        return [];
    }
    try {
        const servicesSnapshot = await firestore.collection("services").get();
        if (servicesSnapshot.empty) {
            return [];
        }
        return servicesSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Service[];
    } catch (error) {
        console.error("Error fetching services:", error);
        return [];
    }
}
