
import { Category, Document, CategoryId } from './types';

export const CATEGORIES: Category[] = [
    { id: CategoryId.Legal, title: "Legal & ID", image: "https://picsum.photos/seed/legal/400/300" },
    { id: CategoryId.Financial, title: "Financial", image: "https://picsum.photos/seed/financial/400/300" },
    { id: CategoryId.Employment, title: "Employment", image: "https://picsum.photos/seed/employment/400/300" },
    { id: CategoryId.Education, title: "Education", image: "https://picsum.photos/seed/education/400/300" },
    { id: CategoryId.Property, title: "Property & Assets", image: "https://picsum.photos/seed/property/400/300" },
    { id: CategoryId.Health, title: "Health & Insurance", image: "https://picsum.photos/seed/health/400/300" },
    { id: CategoryId.Travel, title: "Travel", image: "https://picsum.photos/seed/travel/400/300" },
    { id: CategoryId.Utilities, title: "Utilities & Subscriptions", image: "https://picsum.photos/seed/utilities/400/300" },
];

export const INITIAL_DOCUMENTS: Document[] = [
    { name: "Passport.pdf", uploaded: "2024-01-15", status: "verified", category: CategoryId.Legal },
    { name: "Driver's License.pdf", uploaded: "2024-01-10", status: "pending", category: CategoryId.Legal },
    { name: "Bank Statements.pdf", uploaded: "2024-01-12", status: "verified", category: CategoryId.Financial },
    { name: "Tax Returns 2023.pdf", uploaded: "2024-01-05", status: "pending", category: CategoryId.Financial },
    { name: "Employment Contract.pdf", uploaded: "2024-01-08", status: "verified", category: CategoryId.Employment },
    { name: "University Diploma.pdf", uploaded: "2024-01-03", status: "verified", category: CategoryId.Education },
    { name: "Transcripts.pdf", uploaded: "2023-12-22", status: "verified", category: CategoryId.Education },
    { name: "House Deed.pdf", uploaded: "2023-12-15", status: "verified", category: CategoryId.Property },
    { name: "Health Insurance Card.pdf", uploaded: "2024-01-02", status: "verified", category: CategoryId.Health },
    { name: "Visa Documents.pdf", uploaded: "2023-12-08", status: "pending", category: CategoryId.Travel },
    { name: "Utility Bills.pdf", uploaded: "2024-01-10", status: "verified", category: CategoryId.Utilities },
];
