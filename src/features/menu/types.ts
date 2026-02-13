// Menu data types for Zugba Grill

export type MenuCategory = 'grilled' | 'crunchy' | 'veggie' | 'drinks';

export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: MenuCategory;
    image: string;
    isSpicy?: boolean;
    isVegetarian?: boolean;
    isPopular?: boolean;
}

export interface MenuData {
    categories: {
        id: MenuCategory;
        label: string;
        description: string;
    }[];
    items: MenuItem[];
}
