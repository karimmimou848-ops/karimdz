
export enum CategoryId {
    Legal = "legal",
    Financial = "financial",
    Employment = "employment",
    Education = "education",
    Property = "property",
    Health = "health",
    Travel = "travel",
    Utilities = "utilities",
}

export interface Document {
    name: string;
    uploaded: string;
    status: 'verified' | 'pending' | 'expired';
    category: CategoryId;
    file?: File;
    previewUrl?: string;
}

export interface Category {
    id: CategoryId;
    title: string;
    image: string;
}
