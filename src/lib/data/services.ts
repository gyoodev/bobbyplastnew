
import { firestore } from "@/lib/firebase/client";
import type { Service } from "@/lib/types";
import { collection, getDocs } from "firebase/firestore";

export async function getServices(): Promise<Service[]> {
    try {
        const servicesSnapshot = await getDocs(collection(firestore, "services"));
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
