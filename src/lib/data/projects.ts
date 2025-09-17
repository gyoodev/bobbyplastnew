import type { Project } from "@/lib/types";

export const projects: Project[] = [
    { id: '1', imageId: 'project-1', title: { EN: "Modern Office Complex", BG: "Модерен офис комплекс" }, hint: 'modern building facade', technologies: ['PVC', 'Aluminum', 'Triple Glazing'] },
    { id: '2', imageId: 'project-2', title: { EN: "Suburban Family Home", BG: "Къща в предградията" }, hint: 'house with large windows', technologies: ['Sliding Systems', 'Energy Efficient', 'Double Glazing'] },
    { id: '3', imageId: 'project-3', title: { EN: "Corporate Interior Space", BG: "Корпоративно интериорно пространство" }, hint: 'office interior glass wall', technologies: ['Interior Glazing', 'Safety Glass'] },
    { id: '4', imageId: 'project-4', title: { EN: "Apartment Building Renovation", BG: "Реновация на жилищна сграда" }, hint: 'residential window installation', technologies: ['PVC', 'Installation', 'Renovation'] },
    { id: '5', imageId: 'project-5', title: { EN: "Retail Storefront", BG: "Витрина на магазин" }, hint: 'commercial building entrance', technologies: ['Aluminum', 'Automatic Doors'] },
    { id: '6', imageId: 'project-6', title: { EN: "Luxury Sunroom Extension", BG: "Луксозна слънчева стая" }, hint: 'sunroom with glass roof', technologies: ['Glass Roofs', 'Custom Design', 'Triple Glazing'] },
];
