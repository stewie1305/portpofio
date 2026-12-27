export type ProjectCategory =
  | 'All'
  | 'Marketplace & Maps'
  | 'RBAC & Admin'
  | 'E-Commerce';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  period: string;
  role: string;
  stackSummary: string;
  problemSolved: string;
  description: string;
  highlights: string[];
  techStack: string[];
  keyFiles: string[];
  githubUrl: string;
  liveUrl?: string;
  coverImage: string;
  bentoSpan: 'col-span-1 md:col-span-7' | 'col-span-1 md:col-span-5' | 'col-span-1 md:col-span-12';
}

export interface CodePatternItem {
  id: string;
  title: string;
  subtitle: string;
  project: string;
  language: string;
  filePath: string;
  explanation: string;
  code: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'Education' | 'Marketplace & Maps' | 'RBAC & Systems' | 'E-Commerce UI';
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PROFILE_DATA = {
  fullName: 'Nguyen Minh Hoang',
  displayName: 'Minh Hoang',
  monogram: 'MH',
  handle: 'stewie1305',
  title: 'Frontend Developer · Information Systems Student',
  roles: [
    'Frontend Developer',
    'React & TS Engineer',
    'UI/UX Implementer',
    'IS Student @ FPTU',
  ],
  school: 'FPT University (2023 – 2026) · Major: Information Systems',
  schoolShort: 'FPT University · IS (2023–2026)',
  location: 'Thu Duc City, Ho Chi Minh City, Vietnam',
  locationShort: 'Thu Duc City, HCMC',
  email: 'hoang.1305.stewie@gmail.com',
  phone: '0888247889',
  ielts: '6.0',
  availability: 'Open to Full-Time Frontend Developer Opportunities',
  heroTagline:
    'Information Systems student building responsive, user-friendly web interfaces with React, TypeScript, state management, and modern frontend architecture.',
  aboutBio:
    'Information Systems student at FPT University (2023–2026) with hands-on experience developing academic and personal projects using React, TypeScript, and modern frontend technologies. Familiar with state management (Zustand, TanStack React Query), API integration, form validation, and component-based development. Passionate about creating responsive, user-friendly interfaces and eager to contribute to a professional development team in a full-time Frontend Developer role while continuously learning and growing.',
  socials: {
    github: 'https://github.com/stewie1305',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'juratifact',
    number: '01',
    name: 'Juratifact Marketplace',
    subtitle: 'Location-Based Second-Hand C2C Marketplace Platform',
    category: 'Marketplace & Maps',
    year: '2026',
    period: 'April 2026 – May 2026',
    role: 'Frontend Developer',
    stackSummary: 'React · TypeScript · Vietmap GL JS',
    problemSolved:
      'Enabled buyers and sellers to discover nearby second-hand items through interactive Vietmap GL JS mapping, cached query lifecycles, and type-safe JWT auth flows.',
    description:
      'A web-based C2C marketplace that enables users to buy and sell second-hand items, featuring location-based search, interactive map exploration, optimized TanStack React Query caching, and validated listing & authentication forms.',
    highlights: [
      'Developed interactive map features and user location display using Vietmap GL JS.',
      'Implemented data fetching and caching with TanStack React Query to reduce unnecessary API requests.',
      'Built JWT authentication, form validation, and global state management.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Vietmap GL JS',
      'TanStack React Query',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Tailwind CSS',
      'JWT Auth',
    ],
    keyFiles: [
      'src/features/map/VietmapListingExplorer.tsx',
      'src/hooks/useNearbyListingsQuery.ts',
      'src/store/useAuthStore.ts',
    ],
    githubUrl: 'https://github.com/stewie1305',
    coverImage: '/images/project-juratifact.jpg',
    bentoSpan: 'col-span-1 md:col-span-7',
  },
  {
    id: 'ritual-management',
    number: '02',
    name: 'Ritual Management App',
    subtitle: 'Role-Based Ritual Service Management System',
    category: 'RBAC & Admin',
    year: '2026',
    period: 'Jan 2026 – March 2026',
    role: 'Frontend Developer',
    stackSummary: 'React · TypeScript · RBAC & Caching',
    problemSolved:
      'Streamlined ritual service workflows with JWT authentication, clean role-based access control for users and administrators, cached API state, and instant search & filtering.',
    description:
      'A web-based system for managing ritual services with strict role-based access control (RBAC), responsive administration views, API data caching, and modular reusable UI components.',
    highlights: [
      'Developed JWT authentication and role-based access control (RBAC) for users and administrators.',
      'Implemented API data fetching and caching to improve data management and user experience.',
      'Built search, filtering, and reusable UI components.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'TanStack React Query',
      'React Router',
      'Axios',
      'shadcn/ui',
      'Tailwind CSS',
      'JWT & RBAC',
    ],
    keyFiles: [
      'src/routes/RoleProtectedRoute.tsx',
      'src/features/rituals/useRitualServices.ts',
      'src/components/ui/RitualFilterBar.tsx',
    ],
    githubUrl: 'https://github.com/stewie1305',
    coverImage: '/images/project-ritual.jpg',
    bentoSpan: 'col-span-1 md:col-span-5',
  },
  {
    id: 'true-look-eyewear',
    number: '03',
    name: 'True Look Eyewear',
    subtitle: 'Full-Flow Eyewear E-Commerce & Admin Dashboard',
    category: 'E-Commerce',
    year: '2026',
    period: 'Jan 2026 – March 2026',
    role: 'Frontend Developer',
    stackSummary: 'React · TypeScript · E-Commerce & Admin',
    problemSolved:
      'Delivered an end-to-end eyewear shopping storefront—product browsing, persistent cart, and order tracking—paired with an integrated admin dashboard for catalog and order management.',
    description:
      'An e-commerce platform for eyewear products supporting both customer shopping journeys and administrative operations, powered by RESTful API integrations and responsive component architecture.',
    highlights: [
      'Developed product listing, shopping cart, and order tracking features.',
      'Built an admin dashboard for managing products and orders.',
      'Integrated RESTful APIs and implemented responsive user interfaces.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Zustand',
      'Axios',
      'React Router',
      'Tailwind CSS',
      'shadcn/ui',
      'RESTful APIs',
    ],
    keyFiles: [
      'src/features/storefront/ProductCatalog.tsx',
      'src/store/useCartStore.ts',
      'src/features/admin/OrderManagementTable.tsx',
    ],
    githubUrl: 'https://github.com/stewie1305',
    coverImage: '/images/project-truelook.jpg',
    bentoSpan: 'col-span-1 md:col-span-12',
  },
];

export const CODE_PATTERNS: CodePatternItem[] = [
  {
    id: 'juratifact',
    title: 'Cached Location-Based Query with TanStack React Query',
    subtitle: 'Illustrative pattern · Vietmap viewport bounds + stale-while-revalidate caching',
    project: 'Juratifact Marketplace',
    language: 'TypeScript / React Query',
    filePath: 'src/hooks/useNearbyListingsQuery.ts',
    explanation:
      'Keys map viewport bounds and search radius into TanStack React Query so panning back over visited Thu Duc City / HCMC areas serves cached results without redundant API calls.',
    code: `import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';

export interface GeoBounds {
  lat: number;
  lng: number;
  radiusKm: number;
  category?: string;
}

export function useNearbyListingsQuery(bounds: GeoBounds) {
  return useQuery({
    queryKey: ['listings', 'nearby', bounds.lat.toFixed(3), bounds.lng.toFixed(3), bounds.radiusKm, bounds.category],
    queryFn: async ({ signal }) => {
      const { data } = await apiClient.get('/listings/nearby', {
        params: bounds,
        signal,
      });
      return data;
    },
    staleTime: 1000 * 60 * 3,
    placeholderData: keepPreviousData,
  });
}`,
  },
  {
    id: 'ritual-management',
    title: 'JWT & Role-Based Access Control Route Guard',
    subtitle: 'Illustrative pattern · Declarative React Router RBAC guard for users & admins',
    project: 'Ritual Management App',
    language: 'TypeScript / React Router',
    filePath: 'src/routes/RoleProtectedRoute.tsx',
    explanation:
      'Enforces role boundaries across user and administrator workspaces while preserving deep-link return routes when JWT sessions expire.',
    code: `import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore, type UserRole } from '@/store/useAuthStore';

interface RoleProtectedRouteProps {
  allowedRoles: UserRole[];
}

export function RoleProtectedRoute({ allowedRoles }: RoleProtectedRouteProps) {
  const { user, accessToken } = useAuthStore();
  const location = useLocation();

  if (!accessToken || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}`,
  },
  {
    id: 'true-look-eyewear',
    title: 'Persistent Eyewear Cart Store with Zustand',
    subtitle: 'Illustrative pattern · Immutable quantity updates & derived subtotal selectors',
    project: 'True Look Eyewear',
    language: 'TypeScript / Zustand',
    filePath: 'src/store/useCartStore.ts',
    explanation:
      'Manages shopping cart state cleanly with local persistence and typed selectors so product cards, cart drawers, and checkout summaries stay synchronized.',
    code: `import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  name: string;
  frameFinish: string;
  unitPrice: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  updateQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (incoming) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === incoming.productId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === incoming.productId ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { ...incoming, quantity: 1 }] };
        }),
      updateQty: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
        })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'truelook-cart-v1' }
  )
);`,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)'],
  },
  {
    category: 'State Management',
    skills: ['Zustand', 'TanStack React Query'],
  },
  {
    category: 'UI/UX',
    skills: ['Tailwind CSS', 'shadcn/ui', 'Responsive Design'],
  },
  {
    category: 'Maps & Visualization',
    skills: ['Vietmap GL JS'],
  },
  {
    category: 'Architecture',
    skills: ['Component-based design', 'Reusable UI patterns'],
  },
  {
    category: 'Forms & Validation',
    skills: ['React Hook Form', 'Zod'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'Axios', 'Vite', 'React Router', 'Antigravity', 'Copilot'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'fpt-university',
    period: '2023 – 2026',
    title: 'Bachelor of Information Systems',
    organization: 'FPT University · Ho Chi Minh City',
    type: 'Education',
    highlights: [
      'Majoring in Information Systems with hands-on focus on modern frontend web development.',
      'Built academic and personal web platforms applying React, TypeScript, state management, and RESTful API integration.',
      'English proficiency verified with IELTS 6.0 for international engineering documentation and collaboration.',
    ],
  },
  {
    id: 'exp-juratifact',
    period: 'April 2026 – May 2026',
    title: 'Juratifact Second-hand Marketplace Platform',
    organization: 'Location-Based C2C Web Application',
    type: 'Marketplace & Maps',
    highlights: [
      'Developed interactive map features and user location display using Vietmap GL JS.',
      'Implemented data fetching and caching with TanStack React Query to reduce unnecessary API requests.',
      'Built JWT authentication, schema-validated forms (React Hook Form + Zod), and Zustand global state management.',
    ],
  },
  {
    id: 'exp-ritual',
    period: 'Jan 2026 – March 2026',
    title: 'Ritual Management App',
    organization: 'Role-Based Service Management System',
    type: 'RBAC & Systems',
    highlights: [
      'Developed JWT authentication and role-based access control (RBAC) for users and administrators.',
      'Implemented API data fetching and caching to improve data management and responsiveness.',
      'Built search, multi-criteria filtering, and reusable UI components with Tailwind CSS and shadcn/ui.',
    ],
  },
  {
    id: 'exp-truelook',
    period: 'Jan 2026 – March 2026',
    title: 'True Look Eyewear E-commerce System',
    organization: 'Customer Storefront & Admin Operations',
    type: 'E-Commerce UI',
    highlights: [
      'Developed product listing, shopping cart, and customer order tracking interfaces.',
      'Built an admin dashboard for managing eyewear inventory, products, and customer orders.',
      'Integrated RESTful APIs via Axios and delivered responsive layouts across mobile and desktop viewports.',
    ],
  },
];
