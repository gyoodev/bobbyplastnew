
import { firestore } from "@/lib/firebase/client";
import type { Testimonial } from '@/lib/types';
import { collection, getDocs } from "firebase/firestore";

export async function getTestimonials(): Promise<Testimonial[]> {
    try {
        const testimonialsSnapshot = await getDocs(collection(firestore, "testimonials"));
        if (testimonialsSnapshot.empty) {
            return [];
        }
        return testimonialsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Testimonial));
    } catch (error) {
        console.error("Error fetching testimonials:", error);
        return [];
    }
}
