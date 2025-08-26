export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Borough' | 'Township';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const SCHUYLKILL_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Major Cities and Boroughs
  { name: 'Pottsville', type: 'City', slug: 'pottsville', url: '/pottsville-golf-carts', population: 13346, coordinates: { lat: 40.6859, lng: -76.1955 } },
  { name: 'Schuylkill Haven', type: 'Borough', slug: 'schuylkill-haven', url: '/schuylkill-haven-golf-carts', population: 5548, coordinates: { lat: 40.6310, lng: -76.1727 } },
  { name: 'Saint Clair', type: 'Borough', slug: 'saint-clair', url: '/saint-clair-golf-carts', population: 3019, coordinates: { lat: 40.7203, lng: -76.1921 } },
  { name: 'Minersville', type: 'Borough', slug: 'minersville', url: '/minersville-golf-carts', population: 4252, coordinates: { lat: 40.6918, lng: -76.2671 } },
  { name: 'Tamaqua', type: 'Borough', slug: 'tamaqua', url: '/tamaqua-golf-carts', population: 6958, coordinates: { lat: 40.7995, lng: -75.9702 } },
  { name: 'Orwigsburg', type: 'Borough', slug: 'orwigsburg', url: '/orwigsburg-golf-carts', population: 3106, coordinates: { lat: 40.6562, lng: -76.1035 } },
  { name: 'Pine Grove', type: 'Borough', slug: 'pine-grove', url: '/pine-grove-golf-carts', population: 2156, coordinates: { lat: 40.5484, lng: -76.3855 } },
  { name: 'Tremont', type: 'Borough', slug: 'tremont', url: '/tremont-golf-carts', population: 1739, coordinates: { lat: 40.6034, lng: -76.3860 } },
  
  // Townships
  { name: 'North Manheim Township', type: 'Township', slug: 'north-manheim-township', url: '/north-manheim-township-golf-carts', population: 3515, coordinates: { lat: 40.6901, lng: -76.2357 } },
  { name: 'Norwegian Township', type: 'Township', slug: 'norwegian-township', url: '/norwegian-township-golf-carts', population: 3012, coordinates: { lat: 40.6340, lng: -76.1155 } },
  { name: 'Cass Township', type: 'Township', slug: 'cass-township', url: '/cass-township-golf-carts', population: 2945, coordinates: { lat: 40.7790, lng: -76.2451 } },
  { name: 'Branch Township', type: 'Township', slug: 'branch-township', url: '/branch-township-golf-carts', population: 1890, coordinates: { lat: 40.6234, lng: -76.3567 } },
  { name: 'Wayne Township', type: 'Township', slug: 'wayne-township', url: '/wayne-township-golf-carts', population: 1456, coordinates: { lat: 40.6012, lng: -76.0234 } },
  { name: 'West Penn Township', type: 'Township', slug: 'west-penn-township', url: '/west-penn-township-golf-carts', population: 4712, coordinates: { lat: 40.8123, lng: -75.9890 } },
  
  // Additional Boroughs
  { name: 'Auburn', type: 'Borough', slug: 'auburn', url: '/auburn-golf-carts', population: 792, coordinates: { lat: 40.5987, lng: -76.0954 } },
  { name: 'Deer Lake', type: 'Borough', slug: 'deer-lake', url: '/deer-lake-golf-carts', population: 681, coordinates: { lat: 40.6287, lng: -76.0535 } },
  { name: 'Landingville', type: 'Borough', slug: 'landingville', url: '/landingville-golf-carts', population: 187, coordinates: { lat: 40.6334, lng: -76.1273 } },
  { name: 'New Philadelphia', type: 'Borough', slug: 'new-philadelphia', url: '/new-philadelphia-golf-carts', population: 1048, coordinates: { lat: 40.6890, lng: -76.0123 } },
  { name: 'Port Carbon', type: 'Borough', slug: 'port-carbon', url: '/port-carbon-golf-carts', population: 1982, coordinates: { lat: 40.6901, lng: -76.1677 } },
  { name: 'Shenandoah', type: 'Borough', slug: 'shenandoah', url: '/shenandoah-golf-carts', population: 4669, coordinates: { lat: 40.8179, lng: -76.2010 } },
  { name: 'Mahanoy City', type: 'Borough', slug: 'mahanoy-city', url: '/mahanoy-city-golf-carts', population: 4162, coordinates: { lat: 40.8118, lng: -76.1438 } },
  { name: 'Mount Carmel', type: 'Borough', slug: 'mount-carmel', url: '/mount-carmel-golf-carts', population: 5792, coordinates: { lat: 40.7920, lng: -76.4188 } },
  { name: 'Ashland', type: 'Borough', slug: 'ashland', url: '/ashland-golf-carts', population: 2817, coordinates: { lat: 40.7789, lng: -76.3460 } },
  { name: 'Frackville', type: 'Borough', slug: 'frackville', url: '/frackville-golf-carts', population: 3739, coordinates: { lat: 40.7834, lng: -76.2340 } },
  { name: 'Girardville', type: 'Borough', slug: 'girardville', url: '/girardville-golf-carts', population: 1742, coordinates: { lat: 40.7918, lng: -76.2843 } }
];