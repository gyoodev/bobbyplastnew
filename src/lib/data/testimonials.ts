import type { Testimonial } from '@/lib/types';
import { firestore } from "@/lib/firebase/server";

export async function getTestimonials(): Promise<Testimonial[]> {
    if (!firestore) {
        console.error("Firestore not initialized on the server.");
        return [];
    }
    try {
        const testimonialsSnapshot = await firestore.collection("testimonials").get();
        if (testimonialsSnapshot.empty) {
            return [];
        }
        return testimonialsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Testimonial));
    } catch (error) {
        console.error("Error fetching testimonials:", error);
        return [];
    }
}
