export interface SiteSettings {
    restaurantName: string;
    address: string;
    phone: string;
    email: string;
    openingHours: string;
    socials: {
        facebook?: string;
        instagram?: string;
    };
    heroTitle: string;
    heroSubTitle: string;
}
