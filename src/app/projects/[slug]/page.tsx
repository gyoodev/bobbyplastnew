
import { notFound } from 'next/navigation';
import { firestore } from '@/lib/firebase/client';
import { collection, getDocs, query, where, Timestamp } from 'firebase/firestore';
import type { Project } from '@/lib/types';
import Footer from '@/components/bobbyplast/Footer';
import ProjectPageContent from '@/components/bobbyplast/ProjectPageContent';

async function getProject(slug: string): Promise<Project | null> {
    try {
        const projectsRef = collection(firestore, "projects");
        const q = query(projectsRef, where("slug", "==", slug));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }

        const doc = querySnapshot.docs[0];
        const data = doc.data();

        // Convert Timestamp to a serializable format (ISO string)
        const createdAt = (data.createdAt as Timestamp)?.toDate().toISOString();

        return { 
            id: doc.id, 
            ...data,
            createdAt: createdAt || new Date().toISOString(),
        } as Project;

    } catch (error) {
        console.error("Error fetching project:", error);
        return null;
    }
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = await getProject(params.slug);
  if (!project) {
    return {
      title: 'Project Not Found'
    }
  }
  return {
    title: project.title_en,
    description: project.description_en,
  }
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
    const project = await getProject(params.slug);
  
    if (!project) {
      notFound();
    }
    
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow pt-20">
                <ProjectPageContent project={project} />
            </main>
            <Footer socialLinks={[]} />
        </div>
    )
}
