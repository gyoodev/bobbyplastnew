import type { Project } from "@/lib/types";

export const projects: Project[] = [
    { 
        id: '1', 
        imageId: 'project-1', 
        title: { EN: "Modern Office Complex", BG: "Модерен офис комплекс" }, 
        description: { 
            EN: "Supply and installation of complete facade systems for a modern office building, featuring energy-efficient glazing and sleek aluminum profiles.",
            BG: "Доставка и монтаж на цялостни фасадни системи за модерна офис сграда, включващи енергийно ефективно остъкляване и елегантни алуминиеви профили."
        },
        gallery: ['project-1', 'project-3', 'project-5'],
        hint: 'modern building facade', 
        technologies: ['PVC', 'Aluminum', 'Triple Glazing'] 
    },
    { 
        id: '2', 
        imageId: 'project-2', 
        title: { EN: "Suburban Family Home", BG: "Къща в предградията" },
        description: {
            EN: "Custom window and door solutions for a new-build family home, focusing on aesthetics, security, and thermal insulation with PVC profiles.",
            BG: "Индивидуални решения за прозорци и врати за новопостроена семейна къща, с фокус върху естетика, сигурност и топлоизолация с PVC профили."
        },
        gallery: ['project-2', 'service-windows', 'product-1'],
        hint: 'house with large windows', 
        technologies: ['Sliding Systems', 'Energy Efficient', 'Double Glazing'] 
    },
    { 
        id: '3', 
        imageId: 'project-3', 
        title: { EN: "Corporate Interior Space", BG: "Корпоративно интериорно пространство" },
        description: {
            EN: "Installation of interior glass partitions and doors to create a bright, open, and modern office environment while maintaining acoustic privacy.",
            BG: "Монтаж на интериорни стъклени прегради и врати за създаване на светла, отворена и модерна офис среда, като същевременно се запазва акустичната поверителност."
        },
        gallery: ['project-3', 'project-1', 'product-4'],
        hint: 'office interior glass wall', 
        technologies: ['Interior Glazing', 'Safety Glass'] 
    },
    { 
        id: '4', 
        imageId: 'project-4', 
        title: { EN: "Apartment Building Renovation", BG: "Реновация на жилищна сграда" },
        description: {
            EN: "Complete window replacement for a residential building, improving energy efficiency, reducing noise, and enhancing the overall building aesthetic.",
            BG: "Цялостна подмяна на дограмата на жилищна сграда, подобряване на енергийната ефективност, намаляване на шума и подобряване на цялостната естетика на сградата."
        },
        gallery: ['project-4', 'about-us-image', 'product-2'],
        hint: 'residential window installation', 
        technologies: ['PVC', 'Installation', 'Renovation'] 
    },
    { 
        id: '5', 
        imageId: 'project-5', 
        title: { EN: "Retail Storefront", BG: "Витрина на магазин" },
        description: {
            EN: "Design and installation of an attractive and secure aluminum storefront with automatic doors, creating an inviting entrance for customers.",
            BG: "Проектиране и монтаж на атрактивна и сигурна алуминиева витрина с автоматични врати, създаваща приветлив вход за клиентите."
        },
        gallery: ['project-5', 'service-sliding-systems', 'product-7'],
        hint: 'commercial building entrance', 
        technologies: ['Aluminum', 'Automatic Doors'] 
    },
    { 
        id: '6', 
        imageId: 'project-6', 
        title: { EN: "Luxury Sunroom Extension", BG: "Луксозна слънчева стая" },
        description: {
            EN: "Construction of a bespoke glass sunroom, providing a seamless transition between indoors and outdoors with high-performance glazing for year-round comfort.",
            BG: "Изграждане на поръчкова стъклена слънчева стая, осигуряваща безпроблемен преход между вътрешно и външно пространство с висококачествено остъкляване за комфорт през цялата година."
        },
        gallery: ['project-6', 'product-3', 'product-4'],
        hint: 'sunroom with glass roof', 
        technologies: ['Glass and Glazing', 'Custom Design', 'Triple Glazing'] 
    },
];
