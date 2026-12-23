import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from '@tanstack/react-router';

const SITE_URL = 'https://zugba-grill-web.web.app';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    type?: string;
}

export const SEO: React.FC<SEOProps> = ({
    title = 'Zugba Grill | Authentic Filipino BBQ & Grill',
    description = 'Experience the best authentic Filipino BBQ and grilled specialties. High-quality ingredients, traditional recipes, and a luxury brutalist atmosphere.',
    keywords = 'Zugba Grill, Filipino BBQ, Grill, Inasal, Manila Food, BBQ Cebu, Authentic Filipino Food',
    image = `${SITE_URL}/sample-background.jpg`,
    type = 'website'
}) => {
    const { pathname } = useLocation();
    const url = `${SITE_URL}${pathname}`;
    const fullTitle = title.includes('Zugba Grill') ? title : `${title} | Zugba Grill`;

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={url} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            {/* Additional Tags */}
            <link rel="canonical" href={url} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="theme-color" content="#FF4500" />
        </Helmet>
    );
};
