
"use client";

import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { useEffect, useState } from "react";
import { ProjectForm } from "@/components/bobbyplast/ProjectForm";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { Skeleton } from "@/components/ui/skeleton";
import type { Project } from "@/lib/types";
import { useParams } from "next/navigation";

export default function EditProjectPage() {
    const { setPageTitle } = useAdmin();
    const { language } = useLanguage();
    const t = translations[language].adminProjects;
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const params = useParams();

    useEffect(() => {
        setPageTitle(t.dialog.editTitle);
    }, [language, setPageTitle, t.dialog.editTitle]);

    useEffect(() => {
        const fetchProject = async () => {
            const projectId = params.id as string;
            if (!projectId) {
                setLoading(false);
                return;
            }
            try {
                const docRef = doc(firestore, "projects", projectId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setProject({ id: docSnap.id, ...docSnap.data() } as Project);
                } else {
                    console.error("No such project!");
                }
            } catch (error) {
                console.error("Failed to fetch project:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProject();
    }, [params]);

    if (loading) {
        return (
            <div className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto space-y-6">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-96 w-full" />
                <div className="flex justify-end">
                    <Skeleton className="h-12 w-24" />
                </div>
            </div>
        );
    }

    if (!project) {
        return <div className="p-8 text-center">Project not found.</div>;
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <div className="max-w-2xl mx-auto">
                <ProjectForm project={project} />
            </div>
        </div>
    );
}
