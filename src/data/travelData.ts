export interface HomeDestination {
  slug: string;
  name: string;
  distanceBadge: string;
  description: string;
  image: string;
  alt: string;
}

export interface VehicleItem {
  id: string;
  name: string;
  categoryLabel: string;
  category: 'sedan' | 'suv' | 'muv' | 'van' | 'group';
  acBadge: string;
  seats: string;
  luggage: string;
  acLabel: string;
  minDistance: string;
  image: string;
  alt: string;
  homePreviewImage?: string;
}

export interface DestinationCardItem {
  slug: string;
  name: string;
  intro: string;
  vehicles: string[];
  distance: string;
  estTime: string;
  image: string;
  alt: string;
  category: 'religious' | 'heritage' | 'hill-nature' | 'wildlife' | 'cities';
  highway?: string;
}

export interface DestinationDetailData {
  slug: string;
  name: string;
  heroTitle: string;
  heroBadge: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  distance: string;
  travelTime: string;
  highway: string;
  startingFare: string;
  overviewTitle: string;
  overviewPara1: string;
  overviewPara2: string;
  routeTitle: string;
  routeBadge: string;
  routeSteps: {
    title: string;
    meta: string;
    description: string;
    tone: 'start' | 'mid' | 'end';
  }[];
  attractionsHeading: string;
  attractionsSubtext: string;
  attractions: {
    name: string;
    tag: string;
    description: string;
    rate: string;
    image: string;
    alt: string;
  }[];
}

export interface ServiceItem {
  number: number;
  title: string;
  badge: string;
  icon: string;
  description: string;
  modalLabel: string;
  featured?: boolean;
}

export const WHATSAPP_NUMBER = '919630849264';
export const PHONE_DISPLAY = '+91 96308 49264';
export const CONTACT_PHONE_PLACEHOLDER = '+91 XXXXX XXXXX';
export const BUSINESS_EMAIL = 'omtourandtravels96@gmail.com';
export const BOOKINGS_EMAIL = 'omtourandtravels96@gmail.com';
export const OFFICE_ADDRESS =
  'Plot-397-398, Kolar Rd, B sector, Sarvdharm Colony, Sarvadharm, Bhopal, Madhya Pradesh 462042';

export const HERO_BG_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCQk6aV7-km-umXQSpEelzduUxBuiiAZOUpo_qZMvlX3MaOPLX8Bd8WGp3zQZruZ4g2SzUZXob9wNsg3OM79KQNkxZRLM6v_Qf9EHbC_VsdEeX_hKIoKdxhH9hjrZUcSAKC14U8FyeWBNtxAlJZDTT9x9erbrmOCIbGnsbrYAyoilbRfRWzN2Qv6t0wWQEAqWWnH9vqa9xwN8EJqpqw-J0-Py8YIqgGSA2bjcv7Vg8';

export const ABOUT_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCwhNj78R4kmjrNU50artuVzablqW4JETxP0rMdnwKwAMdxJJgIjSUxO0G50cEhD0O9Y2P-bNxLq1jruiBKZDZaz2OZ-sQF6XWAzUFQWWfZkxfGLAMjpPlup_Jw8XW8Kj2ThEjWiK9p9tUSZM_X-RScf1R1ok9Fh6b51KHdUMqcswtETzEcDcXDRE4uWdqPIQfHXjtL8a_b9qYMlwXNtW7aMgJAZtnv6kzXpeM2nSM';

export const ABOUT_SIDE_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDx5pgIs_XFwgU-JxNeEbxQv5wcso2qU_XcxoUoE8VtkXMmlEVCdh9FKuPXapV01Nd89yneOcznJ3t8tWt5lofSHxHea7xhkdoi0XmCS8gB7hsbYQ3WzOPpg8AHM7J4LX_Fkl3Xa3aA7jbBcbLteGyeLpmghIjkhcaPwpDQLj1YfoHfj6hjPhVr4DleLUELR_5zy_iBUCji-vjw_dT-NgOHarnxKK83O6JKLv63EvA';

export const DESTINATIONS_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBlTn3oVr6KrOWf0Wang3suyokZ8W5clfru_PipctR4AdWuCHlH4Wdti3NCWHc0MjrowEl0QheEUFGve236o-8GvImiSlDdcuEB59cYaXoTYRG-kwwpMsPIihoRsBt8iAUdHb2yXWG-7wrMaW95uKi6nZR_AZqlUgVnhj-q1-Ff9RxmhOv7PRN9Bqo7z5kTIqW-S5ZoePWCNScXCFg9OBTDo1FJK3UorFoSePXp2u8';

export const BHOPAL_MAP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD_1TUlVLL3HI4ICRbXdRyj1ZAhxzwz40PEsSDKOEM3qDprQUNHduTz96hq8duEIIStmQ1qE44KynrrMyR5HRMLxXv4tHCEMzTsiH_aNrf7ume8tLx5PtTr1nJs_MBc6isdFA_0BHkRi5M_HEq_8ytkOXCCXcSLOzv3mGQ98vqx2prsYVcn7A9UKVZz1FalzmhCumK_C25hWXyH3SatGvPwI1TnDdaIacXtcE7OCQA';

export const HOME_DESTINATIONS: HomeDestination[] = [
  {
    slug: 'ujjain',
    name: 'Ujjain',
    distanceBadge: 'Approx. 195 km',
    description: 'Sacred Mahakaleshwar Jyotirlinga and historic Shipra River ghats.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvc4Hw4YZakPgW-59jqAsjhRiUTyUhKymnzCXaxPeLWOHvWFRaKwGxgQwIpMWkcbFrHyNBXz01IkgudB4NHDXi1LWujX9kIApRTgvce2M1xfacPFgJCBK-6FImf--RZ_hjTKPdF1yE-mCoDYunWRuG9vl95j-AwTAwZ9qCf_FZM8Bo7mB99SrGf0BqdsgqiL5pwPpFmNjHb4upJqs7jHEmxq-oK9E7k5A6LXfQQxc',
    alt: 'The sacred Mahakaleshwar Temple complex in Ujjain, Madhya Pradesh',
  },
  {
    slug: 'omkareshwar',
    name: 'Omkareshwar',
    distanceBadge: 'Approx. 270 km',
    description: 'Revered island shrine on the Narmada River, a serene spiritual retreat.',
    image: '/src/assets/images/omkareshwar%20images.jpg',
    alt: 'Scenic view of Omkareshwar ghats and temple on the Narmada River',
  },
  {
    slug: 'kubereshwar-dham',
    name: 'Kubereshwar Dham',
    distanceBadge: 'Approx. 54 km',
    description: 'Popular pilgrimage destination near Sehore, ideal for family visits.',
    image: '/src/assets/images/kubereshwar%20dham.jpg',
    alt: 'Kubereshwar Dham temple complex near Sehore, Madhya Pradesh',
  },
  {
    slug: 'mansarovar-fanda',
    name: 'Mansarovar Fanda',
    distanceBadge: 'Approx. 24 km',
    description: 'Peaceful weekend getaway and spiritual center just outside Bhopal.',
    image: '/src/assets/images/fanda%20mansarovar%20dham.jpg',
    alt: 'Mansarovar Fanda Dham Shiv Lok shrine near Bhopal',
  },
  {
    slug: 'salkanpur-dham',
    name: 'Salkanpur Dham',
    distanceBadge: 'Approx. 80 km',
    description: 'Sacred hilltop shrine of Maa Vindhyavasini Beejasan Devi near Rehti.',
    image: '/src/assets/images/salkanpur.jpg',
    alt: 'Maa Vindhyavasini Beejasan Devi Shrine at Salkanpur Dham',
  },
  {
    slug: 'pachmarhi',
    name: 'Pachmarhi',
    distanceBadge: 'Approx. 190 km',
    description: 'Queen of Satpura—waterfalls, caves, and cool mountain viewpoints.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5bT_amL-XH2--qdRf4hWT_r9Upzc3jXP4x7LMWAIqrtggSNV7P39wJ2qnlmX8420CaldwZpj-jkElnksxGbGZa-n2hnarUoNDT7D6SFOROIYymzLVo9ucSSf_MZ1j5CD-JuhcNOhUlHA2HF0OsULN6ANL-YhbzvXIo-bPGihnp6XfReYspAb1mhJiW1_KMHkN3U5IJ2nQ-xBp5zlwEy1hDzd3BZ4Xq_6lagtYZOw',
    alt: 'Lush green Satpura hills and misty valleys of Pachmarhi',
  },
  {
    slug: 'indore',
    name: 'Indore',
    distanceBadge: 'Approx. 195 km',
    description: 'Commercial hub famous for Rajwada Palace and vibrant food streets.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdBq0U4-r_FfGibwKZJJJ46GLiHSNFX9n7u6ZxfzM7wXlB1nvl33EnxNbMpS5kzeEsBszxNwHTmDB-1LHaXtH0nBvvZFJZyH-Hoteqtj6_d9zW0Vo-PH5fXCMnePFVx3iQXo2tmpyCK_F6w3wx1h9qpxjeemfNt-dVZVpNzs2reexUbKY5key15zAerbmH1S_tjyLKUhLfBInyzs4ealL00oDuQJIDtGAytayOJfc',
    alt: 'Rajwada Palace in Indore, Madhya Pradesh',
  },
  {
    slug: 'maheshwar',
    name: 'Maheshwar',
    distanceBadge: 'Approx. 290 km',
    description: 'Historic Ahilya Fort, Narmada ghats, and handloom heritage.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAI3UY3VgV1_NKH0s7BuTIIaC9TmpyFUFclAqND8b3UB6rEAm6PRlECgiZD2MezUZJwrn4j4CkFj0KlncB9QvqYJzhtv5-kj9Z_83itZkZveLOnOOgyDyPXkke-X93usY5w-x03Wod8XK8eDvH_Yc4UNr1Dd-6n7XVZccZ_SLrdlocpZp_46eL8IUQJhB6UUxn9Z8h28DNNFSKmjQ2XzzFVFoscGeTYfZPxE-Dq9d0',
    alt: 'Ahilya Fort and stone ghats along the Narmada River in Maheshwar',
  },
  {
    slug: 'sanchi',
    name: 'Sanchi',
    distanceBadge: 'Approx. 65 km',
    description: 'UNESCO World Heritage Great Stupa, a short scenic drive from Bhopal.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBd8jtSdKSCM3pfD99-yFxtcYtaALPxqQ9tDfVPCJwKFFtxj7zWw8bfg-aiiBXFBoBK7zKszrOkucE9vZqfW3eWcWSkQKEILf0C94UPUau_Jv7-l-VnbnElX1vAyEReSmT-F9wLNeTht7jSpN5liEmSXVwiM7jQ9IpiJqpgDvsyL8cSJmaiPfqDRbRX6zXuhh6BERf-Guqpumnuk8Eql6dPYBLGyHkEstP30UJ0BLM',
    alt: 'The Great Stupa at Sanchi, Madhya Pradesh',
  },
];

export const AVAILABLE_VEHICLES: VehicleItem[] = [
  {
    id: 'hyundai-aura',
    name: 'Hyundai Aura',
    categoryLabel: 'Sedan Cars',
    category: 'sedan',
    acBadge: 'Full AC',
    seats: '4+1 Seater',
    luggage: '2 Large Bags',
    acLabel: 'AC',
    minDistance: '250 km/day',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYUMdtKNtV7yG_gT5g0-o8DpmKVl0Z4BY4VCBKOveiofpliEnhKObGG-fSCRbjGAgvXY2WcYzv9QEhVgISg34QsAIbPh5Oj1UgV26UhshAiDN9KSRztcl7AegGf2sk_-Kd1w0CienAZVAegLUau4pSswfBTU8qho0wnV9xy561DmyGSOEWGIY8HYFiuC7C9x1yni3KLwSxiuHJoQm_97vG8g13-UIe0eqRtan0Kxg',
    homePreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAvWy0JaE0jaMJbOvr3CysC1QuJ8c-eXcvwOqFif3UUXcGh2St3qNYM1XziIt-PxpAg_zjpqNz3ZXFrYUC9yn0kRxZ_smpCi9OPYALmFTYKu7mTCZf0UEcw7POlPM5GwRkuqx4WMDBnxHU_vffMou-F_NmkK5znaFTCDOlKF-ilQMDoqDMZ14MC5nXOyLswXBxpXMO73zR_9pyPAjOkjNbCpUA-emyXft_dAh-aeME',
    alt: 'Clean white Hyundai Aura compact sedan',
  },
  {
    id: 'maruti-dzire',
    name: 'Maruti Suzuki Dzire',
    categoryLabel: 'Sedan Cars',
    category: 'sedan',
    acBadge: 'Full AC',
    seats: '4+1 Seater',
    luggage: '2 Large Bags',
    acLabel: 'AC',
    minDistance: '250 km/day',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1tf_jG2r56Byc5r5fUajfU9DPMO1ogGgGmq4vAl2_zpD6Hj1yoTxMO4ugmsW9mj-Pbk6cwyV1UfqEWXBCGED1dRyXKxp3qIIidHNC7cJ4yV9FodHokMygxIQCK2K3yMgNKqulpL9PBmgCUjpKsJQRLvU1LzkaoqHsGVLVfZBAMaV5HpGYxEd728LJe7yuUEpYqGwvu5sfWN6Zvd5Tt4eCrZo3y2gOe9bnALPKZW8',
    homePreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCTAz8VRz8KWzmkg7bRySOFV9lqWXnPP2Fu-_69qcHhac8ptSLWHu6cahzBqLbAVWbMrg-Fy6PIaMX_75xKKmFAdPLJ5dfJJPP4yeUYW0sKpjydcmG2pI09IqPMgG64u9jBo1_4JZLX4sDgQYarmd1RVo5PR4cJsWTsefb-DJqUXdJdpjeY0oWiHf4xbQguUPUfj1Bk8ufVPEZg1njJH_dtR-YWfa6ARrqd-CFqxSk',
    alt: 'Pristine silver Maruti Suzuki Dzire sedan',
  },
  {
    id: 'mahindra-scorpio',
    name: 'Mahindra Scorpio',
    categoryLabel: 'SUV Cars',
    category: 'suv',
    acBadge: 'Dual Zone AC',
    seats: '6+1 / 7+1 Seater',
    luggage: '4 Large Bags',
    acLabel: 'AC',
    minDistance: '250 km/day',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNUvYnVF7DQCNiIAjbDD1YCKZIrPAo5wJAe5PAntIG1CwOUCo362OzXRH-ZgJ3yQJN6pZ0lprdSyFYk0QJD5SYfe7N1ShZZxdiuy0bTziqKAYAzBu3L1yYvizI3kS_9PmifVaAOTPl4wE_yC28SCgFo4ZgIUmbABFkeF8Qz8P1c54641vDFcIXLWN22p9L7BF7bjM8astKgzWhcz6wQII3Qx5LpM40EIPQuUj1ZpU',
    homePreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB69eKRpG48cegmC2CZ8v4RbNpBH0Gt2bLOEmJUQMSWW8538ZND2SRfuf9pIgps0Y6GswMdlA8M7DyQ4-sXMR1nrNNmy6DIxK0XQV4EVuXWQcLkputgPeZWMipHcA7tEsZ9U-H333uJEFucCDTJfxCJ_6ypJ5uOPtfkVbDPYNLtesTJX5gwIMxeuE65oQPUFP5p-xSr5TyLFbxIgPl1m0Nv4DbmaSGRVkts8Df57l0',
    alt: 'White Mahindra Scorpio SUV on highway overlook',
  },
  {
    id: 'chevrolet-tavera',
    name: 'Chevrolet Tavera (SUV)',
    categoryLabel: 'SUV Cars',
    category: 'suv',
    acBadge: 'Full AC',
    seats: '7+1 / 8+1 Seater',
    luggage: '4 Large Bags',
    acLabel: 'AC',
    minDistance: '250 km/day',
    image: '/src/assets/images/suv-tavera-rental-service.jpeg',
    homePreviewImage: '/src/assets/images/suv-tavera-rental-service.jpeg',
    alt: 'White Chevrolet Tavera spacious family SUV available for rental in Bhopal',
  },
  {
    id: 'toyota-innova-crysta',
    name: 'Toyota Innova Crysta',
    categoryLabel: 'MUV Cars',
    category: 'muv',
    acBadge: 'Climate Control AC',
    seats: '6+1 / 7+1 Seater',
    luggage: '5 Large Bags',
    acLabel: 'Dual AC',
    minDistance: '250 km/day',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBbxBXOLRlfQVTlgUroVnwPneq4Kbw6LFaGca6X6A8o4ky4qkffTmrJvJp6MRjRC-zeLIH_YkPRSd3z4sOm70OSjAvbewqlk_PlmbRc8CHxYypusZzMSNhNdCU8MJZw8cuN0nu06g2ZWE1yeeitFvMHSXeOZ87J7HpObRSFbmexhnF7jge22aPi1SWDujhOpCWdA4coGAGmTgBE8R01-OR0OUJWTbak_Eaw9CqC1g',
    homePreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBbxBXOLRlfQVTlgUroVnwPneq4Kbw6LFaGca6X6A8o4ky4qkffTmrJvJp6MRjRC-zeLIH_YkPRSd3z4sOm70OSjAvbewqlk_PlmbRc8CHxYypusZzMSNhNdCU8MJZw8cuN0nu06g2ZWE1yeeitFvMHSXeOZ87J7HpObRSFbmexhnF7jge22aPi1SWDujhOpCWdA4coGAGmTgBE8R01-OR0OUJWTbak_Eaw9CqC1g',
    alt: 'Toyota Innova Crysta spacious MUV for family and outstation travel',
  },
  {
    id: 'maruti-ertiga',
    name: 'Maruti Suzuki Ertiga',
    categoryLabel: 'MUV Cars',
    category: 'muv',
    acBadge: 'Dual AC',
    seats: '6+1 Seater',
    luggage: '4 Bags',
    acLabel: 'Dual AC',
    minDistance: '250 km/day',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCNkWSsbTdN9i2wOjMw21Txdlg87fS1zFfoFpC4uKsTKlk03XwuCmCdiUfWezREWH1tUpjGnrNijoZeHqXwsoZUQD6ovpjEL7jBoAfmygSaJn4GwugsCzebig2jAbZfPMq1_jeEq8FK_9xt9xCnXBVHl3p1Y4w1etlJvkNIYKoX0xhK6X-fMnEvKzVfxQseQVj8zuw_-VGeoPiKgkPxDDWlDqQ5Uss6GSI6cjGl3vs',
    homePreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCNkWSsbTdN9i2wOjMw21Txdlg87fS1zFfoFpC4uKsTKlk03XwuCmCdiUfWezREWH1tUpjGnrNijoZeHqXwsoZUQD6ovpjEL7jBoAfmygSaJn4GwugsCzebig2jAbZfPMq1_jeEq8FK_9xt9xCnXBVHl3p1Y4w1etlJvkNIYKoX0xhK6X-fMnEvKzVfxQseQVj8zuw_-VGeoPiKgkPxDDWlDqQ5Uss6GSI6cjGl3vs',
    alt: 'Maruti Suzuki Ertiga family 7-seater MUV cab',
  },
  {
    id: 'toyota-innova',
    name: 'Toyota Innova',
    categoryLabel: 'MUV Cars',
    category: 'muv',
    acBadge: 'Full AC',
    seats: '6+1 / 7+1 Seater',
    luggage: '4 Large Bags',
    acLabel: 'AC',
    minDistance: '250 km/day',
    image: '/src/assets/images/toyota_innova_muv_1796629813405.jpg',
    homePreviewImage: '/src/assets/images/toyota_innova_muv_1796629813405.jpg',
    alt: 'White Toyota Innova MUV cab parked along highway overlook',
  },
  {
    id: 'maruti-eeco',
    name: 'Maruti Suzuki Eeco',
    categoryLabel: 'Passenger Vans',
    category: 'van',
    acBadge: 'AC / Non-AC',
    seats: '6+1 Seater',
    luggage: '3 Medium Bags',
    acLabel: 'AC Available',
    minDistance: '250 km/day',
    image: '/src/assets/images/maruti-suzuki-eeco.jpg',
    homePreviewImage: '/src/assets/images/maruti-suzuki-eeco.jpg',
    alt: 'Clean white Maruti Suzuki Eeco passenger van',
  },
  {
    id: 'passenger-vans',
    name: 'Other Passenger Vans',
    categoryLabel: 'Passenger Vans',
    category: 'van',
    acBadge: 'Full AC',
    seats: '7+1 / 8+1 Seater',
    luggage: '4 Large Bags',
    acLabel: 'AC',
    minDistance: '250 km/day',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC2EjED3L2_bALstrEUjGxCGaYEINnYgY28kwD996T-GqAmstrEOhRNl8NyvTrUDNfiueYfJ62wmvPZoo_p1cS-9ywVftBBd8aZ1PmIPf1XLzjgyi9qQ0MRAraCLknHNT49HO68KY6fsyVTD-_XboTwCE73MBXdIBxF1vOaLr0I0fNKUkAvrJCmVy9072J5esF9_w_u-9OCXgchBahSMmcZJ3pNoby9OnN8DRqbwd8',
    homePreviewImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBCpqF-qLa403Xnufl5UgSYG9x7-_IcwSWrMLrUZv_128AglqKjjKYWe2SRJrU3v-zfzDFA7W8-1RGCg0veawP_s1RpAekv51yEmwGVzkLncTuAVdaaQib-qVPWRQeT6GKbf2dXAXDNyqk0gbcks_Umjzh-wi2bmP_BQHbJdNQEOkGDfsyAqHpqttqGbcCRhk5pmREK7iKJ5PqYke9iXhDnm93Up_LcMCSzpnASO-s',
    alt: 'Modern silver multi-purpose passenger van',
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller',
    categoryLabel: 'Group Travel',
    category: 'group',
    acBadge: 'Roof AC',
    seats: '12+1 / 17+1 Seater',
    luggage: '10+ Bags',
    acLabel: 'Full AC',
    minDistance: '250 km/day',
    image: '/src/assets/images/tempo-traveller.jpg',
    homePreviewImage: '/src/assets/images/tempo-traveller.jpg',
    alt: 'White Force Tempo Traveller luxury tourist coach',
  },
];

export const DESTINATIONS_HUB: DestinationCardItem[] = [
  // 1. Religious Destinations (5)
  {
    slug: 'ujjain',
    name: 'Ujjain',
    category: 'religious',
    intro: 'Home to the sacred Mahakaleshwar Jyotirlinga, Ram Ghat on the Shipra River, and vibrant evening aarti.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '195 km',
    estTime: '3 hrs 30 mins',
    highway: 'Indore–Bhopal Rd & NH 752D',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvc4Hw4YZakPgW-59jqAsjhRiUTyUhKymnzCXaxPeLWOHvWFRaKwGxgQwIpMWkcbFrHyNBXz01IkgudB4NHDXi1LWujX9kIApRTgvce2M1xfacPFgJCBK-6FImf--RZ_hjTKPdF1yE-mCoDYunWRuG9vl95j-AwTAwZ9qCf_FZM8Bo7mB99SrGf0BqdsgqiL5pwPpFmNjHb4upJqs7jHEmxq-oK9E7k5A6LXfQQxc',
    alt: 'Grand temple architecture of Mahakaleshwar Jyotirlinga in Ujjain, Madhya Pradesh',
  },
  {
    slug: 'omkareshwar',
    name: 'Omkareshwar',
    category: 'religious',
    intro: "Revered island shrine shaped like the sacred 'Om' symbol on the Narmada River, featuring serene ghats.",
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '270 km',
    estTime: '5 hrs 45 mins',
    highway: 'Indore–Bhopal Rd, NH 52 & NH 347BG',
    image: '/src/assets/images/omkareshwar%20images.jpg',
    alt: 'Scenic view of Omkareshwar ghats and temple on the Narmada River',
  },
  {
    slug: 'kubereshwar-dham',
    name: 'Kubereshwar Dham',
    category: 'religious',
    intro: 'Popular spiritual destination near Sehore known for Rudraksh festivals and peaceful devotional gatherings.',
    vehicles: ['Sedan', 'SUV'],
    distance: '54 km',
    estTime: '1 hr 15 mins',
    highway: 'Indore–Bhopal Rd & Sehore Bypass Rd',
    image: '/src/assets/images/kubereshwar%20dham.jpg',
    alt: 'Kubereshwar Dham temple complex near Sehore, Madhya Pradesh',
  },
  {
    slug: 'mansarovar-fanda',
    name: 'Mansarovar Fanda',
    category: 'religious',
    intro: 'Tranquil spiritual and lakeside retreat near Bhopal ideal for quiet family visits and weekend darshan.',
    vehicles: ['Sedan', 'SUV'],
    distance: '24 km',
    estTime: '40 mins',
    highway: 'Khajuri Sadak / Indore–Bhopal Rd',
    image: '/src/assets/images/fanda%20mansarovar%20dham.jpg',
    alt: 'Mansarovar Fanda Dham Shiv Lok shrine near Bhopal',
  },
  {
    slug: 'salkanpur-dham',
    name: 'Salkanpur Dham',
    category: 'religious',
    intro: 'Sacred hilltop temple of Maa Vindhyavasini Beejasan Devi near Rehti with scenic ropeway and valley views.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '80 km',
    estTime: '2 hrs',
    highway: 'NH 46 & SH 67',
    image: '/src/assets/images/salkanpur.jpg',
    alt: 'Maa Vindhyavasini Beejasan Devi Shrine at Salkanpur Dham',
  },

  // 2. Heritage and Tourism (9)
  {
    slug: 'sanchi',
    name: 'Sanchi',
    category: 'heritage',
    intro: 'UNESCO World Heritage Site famous for the Great Stupa, Ashoka Pillar, and ancient Buddhist monuments.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '65 km',
    estTime: '1 hr 40 mins',
    highway: 'NH 146 & Bhopal–Vidisha Hwy',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBd8jtSdKSCM3pfD99-yFxtcYtaALPxqQ9tDfVPCJwKFFtxj7zWw8bfg-aiiBXFBoBK7zKszrOkucE9vZqfW3eWcWSkQKEILf0C94UPUau_Jv7-l-VnbnElX1vAyEReSmT-F9wLNeTht7jSpN5liEmSXVwiM7jQ9IpiJqpgDvsyL8cSJmaiPfqDRbRX6zXuhh6BERf-Guqpumnuk8Eql6dPYBLGyHkEstP30UJ0BLM',
    alt: 'The iconic Great Stupa of Sanchi in Madhya Pradesh',
  },
  {
    slug: 'bhimbetka',
    name: 'Bhimbetka',
    category: 'heritage',
    intro: 'Prehistoric rock shelters and UNESCO site showcasing millennia-old cave paintings amidst sandstone formations.',
    vehicles: ['Sedan', 'SUV'],
    distance: '45 km',
    estTime: '1 hr',
    image: '/src/assets/images/bhimbetka_caves_1796468939494.jpg',
    alt: 'Massive natural sandstone rock shelters of Bhimbetka in Madhya Pradesh',
  },
  {
    slug: 'bhojpur',
    name: 'Bhojpur',
    category: 'heritage',
    intro: "Home to the monumental 11th-century Bhojeshwar Shiva Temple featuring one of India's tallest Shivlings.",
    vehicles: ['Sedan', 'SUV'],
    distance: '32 km',
    estTime: '50 mins',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAEJl45TdSnCX70_Bal8ZvgOwzSRxytQR_3la8vPCngoKNRgqTQ0vyZNjpyEkJu5xw9bGyJ62AdtYjFH_YnFuI-w2AX6kxJ2Ibwa-gXRuQjHk0a0LFRl6AfAgrAADROVNyIkKqQ-TqJOAEK2XpIUi8g_SCnYRMD8GG3yAxsv9sbfAV1v2saRZ8lKbwiqUYCOYCqWWgxSM5FiB4sJoUc9mmnaWK9srXqW2ah6G7Ld4c',
    alt: 'Bhojeshwar Temple sandstone heritage architecture in Bhojpur',
  },
  {
    slug: 'chanderi',
    name: 'Chanderi',
    category: 'heritage',
    intro: 'Historic hill-fort town celebrated for its Bundela palaces, stepwells, and world-renowned handloom sarees.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '215 km',
    estTime: '4.5 hrs',
    image: '/src/assets/images/gwalior_fort_1796468939216.jpg',
    alt: 'Chanderi Fort and heritage sandstone architecture in Madhya Pradesh',
  },
  {
    slug: 'gwalior',
    name: 'Gwalior',
    category: 'heritage',
    intro: 'Dominated by the imposing Gwalior Fort, Man Singh Palace, and the opulent Jai Vilas Palace museum.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '410 km',
    estTime: '7 hrs',
    image: '/src/assets/images/gwalior_fort_1796468939216.jpg',
    alt: 'The imposing sandstone walls and Man Singh Palace of Gwalior Fort',
  },
  {
    slug: 'orchha',
    name: 'Orchha',
    category: 'heritage',
    intro: 'Timeless medieval town along the Betwa River famous for Jahangir Mahal, cenotaphs, and Ram Raja Temple.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '320 km',
    estTime: '6 hrs',
    image: '/src/assets/images/orchha_cenotaphs_1796468938774.jpg',
    alt: 'Royal Chhatris cenotaphs and Jahangir Mahal of Orchha',
  },
  {
    slug: 'khajuraho',
    name: 'Khajuraho',
    category: 'heritage',
    intro: 'World-famous UNESCO temple complex renowned for its exquisite Nagara-style architecture and stone sculptures.',
    vehicles: ['SUV', 'Tempo Traveller'],
    distance: '375 km',
    estTime: '7 hrs',
    image: '/src/assets/images/khajuraho_temple_1796468938739.jpg',
    alt: 'Kandariya Mahadeva Temple in Khajuraho, Madhya Pradesh',
  },
  {
    slug: 'mandu',
    name: 'Mandu',
    category: 'heritage',
    intro: 'Romantic fortress city perched on the Vindhya ranges, known for Jahaz Mahal, Hindola Mahal, and monsoon lakes.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '290 km',
    estTime: '5.5 hrs',
    image: '/src/assets/images/orchha_cenotaphs_1796468938774.jpg',
    alt: 'Jahaz Mahal and historic palaces in Mandu, Madhya Pradesh',
  },
  {
    slug: 'maheshwar',
    name: 'Maheshwar',
    category: 'heritage',
    intro: 'Sacred Narmada riverfront town featuring Ahilya Fort, majestic ghats, and traditional Maheshwari weaving.',
    vehicles: ['Sedan', 'SUV'],
    distance: '290 km',
    estTime: '5 hrs 30 mins',
    highway: 'Indore–Bhopal Rd & NH 52',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAI3UY3VgV1_NKH0s7BuTIIaC9TmpyFUFclAqND8b3UB6rEAm6PRlECgiZD2MezUZJwrn4j4CkFj0KlncB9QvqYJzhtv5-kj9Z_83itZkZveLOnOOgyDyPXkke-X93usY5w-x03Wod8XK8eDvH_Yc4UNr1Dd-6n7XVZccZ_SLrdlocpZp_46eL8IUQJhB6UUxn9Z8h28DNNFSKmjQ2XzzFVFoscGeTYfZPxE-Dq9d0',
    alt: 'Ahilya Fort and stone ghats of Maheshwar overlooking the Narmada River',
  },

  // 3. Hill Stations and Nature (5)
  {
    slug: 'pachmarhi',
    name: 'Pachmarhi',
    category: 'hill-nature',
    intro: 'The Queen of Satpura—a lush hill station with Bee Falls, Dhupgarh sunset point, and ancient Pandav Caves.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '190 km',
    estTime: '4 hrs 30 mins',
    highway: 'NH 46, SH 67 & SH 41A',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8lEwITOm_h_ywQaJh3fpZUqnOrGnqPUD8eL7yeEoJWbr4naTS973CM9tNWV6K3yusSfar6Ipel3oRMtDKJ8HH23i509tAgop3z3f04t1EJSNoxKY4g_w1ZJy_Ltdp4FvwaWzcKeqjX1dvBDT_piLtnM1x0iBxxVLa9fafwSRn4aTf3gIuCyCk9VFbudZhX9x6ihiD8lBiZXznTtlFMVoZ6kntuYPYgdXXhvDqhW8',
    alt: 'Scenic misty green valleys and hills of Pachmarhi',
  },
  {
    slug: 'amarkantak',
    name: 'Amarkantak',
    category: 'hill-nature',
    intro: 'Sacred hill plateau and origin of the Narmada and Son rivers, surrounded by dense sal forests and waterfalls.',
    vehicles: ['SUV', 'Tempo Traveller'],
    distance: '530 km',
    estTime: '9.5 hrs',
    image: '/src/assets/images/amarkantak_waterfall_1796468939758.jpg',
    alt: 'Kapildhara waterfall and green hills in Amarkantak',
  },
  {
    slug: 'satpura',
    name: 'Satpura',
    category: 'hill-nature',
    intro: 'Untouched biosphere reserve offering serene backwaters at Madhai, boat safaris, and scenic forest trails.',
    vehicles: ['Sedan', 'SUV'],
    distance: '135 km',
    estTime: '3 hrs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5bT_amL-XH2--qdRf4hWT_r9Upzc3jXP4x7LMWAIqrtggSNV7P39wJ2qnlmX8420CaldwZpj-jkElnksxGbGZa-n2hnarUoNDT7D6SFOROIYymzLVo9ucSSf_MZ1j5CD-JuhcNOhUlHA2HF0OsULN6ANL-YhbzvXIo-bPGihnp6XfReYspAb1mhJiW1_KMHkN3U5IJ2nQ-xBp5zlwEy1hDzd3BZ4Xq_6lagtYZOw',
    alt: 'Tranquil valleys and mountain ranges of Satpura Biosphere Reserve',
  },
  {
    slug: 'bhedaghat',
    name: 'Bhedaghat',
    category: 'hill-nature',
    intro: 'Dramatic 100-foot white marble cliffs rising on both sides of the Narmada River alongside Dhuandhar Falls.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '335 km',
    estTime: '6.5 hrs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBK58t7SrdSi4DjUt365IuXN2tvUkIGLy8uQVISRnskCI7rXWNjY4Tlc11-pY4M5obLfwhs127aideaczA2i4yJvPkQPrDvn0dbUGgOlW_USDRVMyFJUdiDagEkQclPv4dgK0jMKy1F8WMgO7qKpbtSiQQkSa6TnP26eOOIRajty-5P-iMLWxRUgULsLQ2ZWoOlgRC7uyhs9tiQagku_F_aYaGYVH32Ye9ZolrTr4g',
    alt: 'Towering white marble cliffs of Bhedaghat along the Narmada River',
  },
  {
    slug: 'jabalpur',
    name: 'Jabalpur',
    category: 'hill-nature',
    intro: 'Gateway to marble rocks and eastern MP, blending colonial heritage, Madan Mahal Fort, and riverside ghats.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '320 km',
    estTime: '6 hrs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBK58t7SrdSi4DjUt365IuXN2tvUkIGLy8uQVISRnskCI7rXWNjY4Tlc11-pY4M5obLfwhs127aideaczA2i4yJvPkQPrDvn0dbUGgOlW_USDRVMyFJUdiDagEkQclPv4dgK0jMKy1F8WMgO7qKpbtSiQQkSa6TnP26eOOIRajty-5P-iMLWxRUgULsLQ2ZWoOlgRC7uyhs9tiQagku_F_aYaGYVH32Ye9ZolrTr4g',
    alt: 'Scenic Narmada River gateway and hills of Jabalpur',
  },

  // 4. Wildlife Tourism (3)
  {
    slug: 'kanha-national-park',
    name: 'Kanha National Park',
    category: 'wildlife',
    intro: "One of India's finest tiger reserves, celebrated for sprawling meadows, sal forests, and the rare barasingha.",
    vehicles: ['SUV', 'Tempo Traveller'],
    distance: '470 km',
    estTime: '8.5 hrs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCPuAnT1xVDDxckNqqmbHLVRjl3c4FglnFtFRsGana-7tpJFaCXS8-zvAmePKjmgc93nnVFhRPW-ltPx-4dndHGPt4aDovp3AD-3zXavhoMjVOWCd1I10rS_C8g-c7VAmw0ssUZ1q-zzaFwy03q7GlgT-lAt75V7O-V7TOmDAEBkCssiAvKQQ1tEOGaRd5H8Vlz0oPG7w5HPjIfT6jiBawRQtw5eIDWu94yLTST_So',
    alt: 'Sunlit forest trail and Bengal tiger habitat in Kanha National Park',
  },
  {
    slug: 'bandhavgarh-national-park',
    name: 'Bandhavgarh National Park',
    category: 'wildlife',
    intro: 'Renowned for high Royal Bengal Tiger density, ancient hilltop fort ruins, and dramatic bamboo-lined valleys.',
    vehicles: ['SUV', 'Tempo Traveller'],
    distance: '485 km',
    estTime: '9 hrs',
    image: '/src/assets/images/bandhavgarh_safari_1796468939736.jpg',
    alt: 'Safari track through bamboo and sal forest in Bandhavgarh National Park',
  },
  {
    slug: 'pench-national-park',
    name: 'Pench National Park',
    category: 'wildlife',
    intro: 'The inspiration behind The Jungle Book, featuring teak forests, the Pench River, and rich wildlife.',
    vehicles: ['SUV', 'Tempo Traveller'],
    distance: '380 km',
    estTime: '7 hrs',
    image: '/src/assets/images/bandhavgarh_safari_1796468939736.jpg',
    alt: 'Teak forest and safari corridor in Pench National Park',
  },

  // 5. Other Popular Cities (3)
  {
    slug: 'indore',
    name: 'Indore',
    category: 'cities',
    intro: "Madhya Pradesh's commercial capital, famous for Sarafa Bazaar street food, Rajwada Palace, and clean boulevards.",
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '195 km',
    estTime: '4 hrs',
    highway: 'Indore–Bhopal Rd',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdBq0U4-r_FfGibwKZJJJ46GLiHSNFX9n7u6ZxfzM7wXlB1nvl33EnxNbMpS5kzeEsBszxNwHTmDB-1LHaXtH0nBvvZFJZyH-Hoteqtj6_d9zW0Vo-PH5fXCMnePFVx3iQXo2tmpyCK_F6w3wx1h9qpxjeemfNt-dVZVpNzs2reexUbKY5key15zAerbmH1S_tjyLKUhLfBInyzs4ealL00oDuQJIDtGAytayOJfc',
    alt: 'Historic Rajwada Palace in Indore, Madhya Pradesh',
  },
  {
    slug: 'ujjain-city',
    name: 'Ujjain',
    category: 'cities',
    intro: 'Major cultural and spiritual hub offering seamless intercity connectivity from Bhopal for business and family trips.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: '195 km',
    estTime: '3 hrs 30 mins',
    highway: 'Indore–Bhopal Rd & NH 752D',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBl-8QRPFaiv-Wt3ul0BLx5IKF4n73lDdjDETM5ITjxuL5T31ruVyL61AS3eOGNGtwlnPQgkrtWfgrXsNlpCNrQFWyexNkRN83fksZqDRzx-xILrLevFuOoa8d53UkOwFgN6GFsgDrAbI0pIWlGEqzyNiCApnlqxfHoE2FDXc1cFL-RgqdGrW6i_p0HN5boX7LkZpIM-yt_Ek22341gYe2XhZbJsNWVKQ8BXcjpfMA',
    alt: 'Scenic Ram Ghat along the Shipra River in Ujjain',
  },
  {
    slug: 'bhopal',
    name: 'Bhopal',
    category: 'cities',
    intro: 'The City of Lakes—explore Upper Lake, Van Vihar, Tribal Museum, and Sanchi-Bhojpur day circuits.',
    vehicles: ['Sedan', 'SUV', 'Tempo Traveller'],
    distance: 'Local',
    estTime: 'Full / Half Day',
    image: DESTINATIONS_HERO_IMAGE,
    alt: 'Upper Lake Bhojtal scenic promenade in Bhopal',
  },
];

export const UJJAIN_DETAIL: DestinationDetailData = {
  slug: 'ujjain',
  name: 'Ujjain',
  heroTitle: 'Bhopal to Ujjain Cab Service',
  heroBadge: 'MOST POPULAR SPIRITUAL ROUTE',
  heroSubtitle:
    'Comfortable, punctual, and reliable outstation taxis from Bhopal to the sacred city of Mahakaleshwar.',
  heroImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAMUnkNYjUnx7rXdR1LMooXFV3BQYWGCvC6iwski_gsFMVZolKydVYGsTckOvriVEV1HA7A4Ke248M0De0hzJDkXVPHxlAAnrY6kd4IwmPZ0V69PD9R0j3tzV-1f8gEZjtDpMkXW-ycRAxqIc4jZub94mOloYRHd1rC1SjheEbbMMUZatPwV1whd-9VEYcsfA_r3gDKKQ2PByY0-u3t41P7p44pZfRNg4V6Vu5rCs4',
  heroAlt: 'Ujjain Mahakaleshwar and Shipra River Ghats',
  distance: '195 km',
  travelTime: '3 hrs 30 mins',
  highway: 'Indore–Bhopal Rd & NH 752D',
  startingFare: '₹2,499',
  overviewTitle: 'Discover Ujjain: The Timeless City of Mahakal',
  overviewPara1:
    "Located on the banks of the sacred Shipra River, Ujjain is one of India's seven holiest cities (Sapta Puri) and home to the revered Shri Mahakaleshwar Jyotirlinga. Whether you are planning a peaceful family darshan, attending the divine Bhasma Aarti, or exploring ancient astronomical heritage at Vedh Shala, a private cab from Bhopal ensures a stress-free and flexible journey.",
  overviewPara2:
    'With OM TOUR AND TRAVELS, you get verified local drivers familiar with temple timings, parking zones, and clean highway stopovers—making your pilgrimage or weekend getaway effortless.',
  routeTitle: 'Bhopal to Ujjain Highway Route',
  routeBadge: 'Smooth 4-Lane Highway',
  routeSteps: [
    {
      title: 'Bhopal (Pickup Point)',
      meta: '0 km • Start',
      description:
        'Doorstep pickup from Habibganj/Rani Kamalapati Station, Bhopal Junction, Raja Bhoj Airport, or your residence.',
      tone: 'start',
    },
    {
      title: 'Sehore & Ashta',
      meta: '~80 km • 1.5 hrs',
      description:
        'Popular highway refreshment stopovers with clean family restaurants and fuel stations along Indore–Bhopal Rd.',
      tone: 'mid',
    },
    {
      title: 'Dewas (via NH 752D)',
      meta: '~152 km • 2.5 hrs',
      description:
        'Optional short detour to Maa Chamunda Tekri temple before taking the smooth NH 752D highway to Ujjain.',
      tone: 'mid',
    },
    {
      title: 'Ujjain (Destination)',
      meta: '195 km • ~3 hrs 30 mins',
      description:
        'Drop-off at Mahakaleshwar Temple corridor, hotel, or Shipra Ghat as per your itinerary.',
      tone: 'end',
    },
  ],
  attractionsHeading: 'Popular Attractions in Ujjain',
  attractionsSubtext:
    'Customize your itinerary with our local sightseeing add-ons. Our drivers cover all major temples and ghats.',
  attractions: [
    {
      name: 'Shri Mahakaleshwar Temple',
      tag: 'Jyotirlinga',
      description:
        'One of the twelve sacred Jyotirlingas in India, renowned for its early morning Bhasma Aarti and spiritual energy.',
      rate: 'From ₹2,499',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAEJl45TdSnCX70_Bal8ZvgOwzSRxytQR_3la8vPCngoKNRgqTQ0vyZNjpyEkJu5xw9bGyJ62AdtYjFH_YnFuI-w2AX6kxJ2Ibwa-gXRuQjHk0a0LFRl6AfAgrAADROVNyIkKqQ-TqJOAEK2XpIUi8g_SCnYRMD8GG3yAxsv9sbfAV1v2saRZ8lKbwiqUYCOYCqWWgxSM5FiB4sJoUc9mmnaWK9srXqW2ah6G7Ld4c',
      alt: 'Shri Mahakaleshwar Jyotirlinga',
    },
    {
      name: 'Ram Ghat (Shipra River)',
      tag: 'Sacred Ghat',
      description:
        'The oldest bathing ghat in Ujjain, famous for its peaceful evening Shipra Aarti and vibrant cultural atmosphere.',
      rate: 'From ₹2,499',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBl-8QRPFaiv-Wt3ul0BLx5IKF4n73lDdjDETM5ITjxuL5T31ruVyL61AS3eOGNGtwlnPQgkrtWfgrXsNlpCNrQFWyexNkRN83fksZqDRzx-xILrLevFuOoa8d53UkOwFgN6GFsgDrAbI0pIWlGEqzyNiCApnlqxfHoE2FDXc1cFL-RgqdGrW6i_p0HN5boX7LkZpIM-yt_Ek22341gYe2XhZbJsNWVKQ8BXcjpfMA',
      alt: 'Ram Ghat Shipra River',
    },
    {
      name: 'Kal Bhairav Temple',
      tag: 'Heritage',
      description:
        'An ancient temple dedicated to the guardian deity of Ujjain, located about 5 km from the main city center.',
      rate: 'From ₹2,499',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAYE-Ni7N16SF6l63q08ykz8n2TvQj-MWFILMOPpc_fKShCDGyy6PB9DrHdRy9qwF8mtQn4-S9mhSZXh-TlNrs-8lFUshJbgh-JtBImTcYWUyeMRcrz2oZeGwbaaZ-R2eEnTSNahBd29jfMItUl34AEIcRXFeUs-R3GMext0ffzuefL1ybn5Ado5ljg7-NIkHYbwmuYB2Jpe77_01PqidV6f9kFdBVjFHx0UzEggbs',
      alt: 'Kal Bhairav Temple',
    },
    {
      name: 'Sandipani Ashram',
      tag: 'Ashram',
      description:
        'The historic hermitage where Lord Krishna and Sudama received their education from Guru Sandipani.',
      rate: 'From ₹2,499',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBhBPn0IdFc9JLc9DwSXRgetxivMxy1tKIE-rb4qYcS_w1fvC9-T9D9nxmej4NpBbCAdgfmFefnINYk2rKDQx4Uyj1zRsKoNsDJGGwh16NQenq2k2OWiQjemK1ZNVpNDU2DFiGyVSeBbQF-rBjnlYUfNWPqZZX7v4LcP70y9bdJRuvQ3dhri35cbU1fEBNjViahbNk4BJXWV1OYKPBTSN5qUJ504IC6un5h6jalc38',
      alt: 'Sandipani Ashram',
    },
    {
      name: 'Harsiddhi Temple',
      tag: 'Shakti Peeth',
      description:
        'Revered as one of the 51 Shakti Peethas, featuring two towering lamp pillars lit during festivals.',
      rate: 'From ₹2,499',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDutuCQiX9pDQeRCccVlAPrBD1WW8vvY-eAGVky7A7GVaoydSKNUra6JGwkv8JuhsbN2MjXEXiJqlHffIrh-iD6gfgsPZ1FWyWP2oBzajb4lL-_FodowqWPtS4XaKeYsz7gHFIcPYNsJzuaKi8xA2VxW0bInO7Avouv8fsziqQ7ilWij5WqMkh-FOVt8FbpS4Y68wMpjbBXIjVd6h-nipqtm4U-_CoB5Bd2B0nKMEQ',
      alt: 'Harsiddhi Temple',
    },
    {
      name: 'Vedh Shala (Jantar Mantar)',
      tag: 'Observatory',
      description:
        'Built by Maharaja Jai Singh II in the 18th century, this historic observatory still measures planetary positions.',
      rate: 'From ₹2,499',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBHpB7cvVQFDDdq7ur49qAlcM3OrJf-bWNzkQ4h6Bpm5vfsmhFDC_1SNg3wIp8bJQcDPkqPIvRrSFg_f5BtQPHjTK-Iu8wzLAlw_ObNX6k5KsxndMfYh-OYQBYACSuaNZ1nBOL6xRIXi4_P1Y2A9P5CNkymthI9yOPgeKfEZfAykDt9d1gQ2m4bKlV3XbYzhnH4wqulp843GrpE190ECuKSn2wkaf6K9s9lxjsm-Zk',
      alt: 'Vedh Shala Observatory',
    },
  ],
};

export const DETAIL_SUGGESTED_VEHICLES = [
  {
    selectValue: 'Sedan (Swift Dzire / Etios)',
    name: 'Swift Dzire / Etios',
    subtitle: 'Comfortable AC Sedan',
    badge: 'Best Value',
    badgeClass: 'bg-primary-fixed text-primary',
    seats: '4+1 Seats',
    bags: '2 Bags',
    ac: 'AC',
    ctaLabel: 'Select Sedan',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAArXtF8RNjH8E0EhnAkYd3xe7pqmvIDIZbQ6sj8gA3loezdHLm1iaPSUjfREgkbREr2MI8QPvHWPlTOX7-EFl6bgloSVsz1AH_p0hvwz1pq9b3InzdZaXFNSgpEYvpoN1ZjWjvHfoch2daR5XtvUmbB2ggOymSGPZpO0ZOZ52iwl4aaiRqe64TinSWRx5oyvtvqYFDjl1RpnQCCGvQKD826pdfnnFZpZIDaw0hEm8',
    alt: 'Swift Dzire Sedan',
  },
  {
    selectValue: 'SUV (Maruti Ertiga)',
    name: 'Maruti Ertiga',
    subtitle: 'Spacious Family MPV',
    badge: 'Family Choice',
    badgeClass: 'bg-secondary-fixed text-on-secondary-fixed',
    seats: '6+1 Seats',
    bags: '4 Bags',
    ac: 'Dual AC',
    ctaLabel: 'Select Ertiga',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCNkWSsbTdN9i2wOjMw21Txdlg87fS1zFfoFpC4uKsTKlk03XwuCmCdiUfWezREWH1tUpjGnrNijoZeHqXwsoZUQD6ovpjEL7jBoAfmygSaJn4GwugsCzebig2jAbZfPMq1_jeEq8FK_9xt9xCnXBVHl3p1Y4w1etlJvkNIYKoX0xhK6X-fMnEvKzVfxQseQVj8zuw_-VGeoPiKgkPxDDWlDqQ5Uss6GSI6cjGl3vs',
    alt: 'Maruti Ertiga MPV',
  },
  {
    selectValue: 'Premium SUV (Innova Crysta)',
    name: 'Toyota Innova Crysta',
    subtitle: 'Premium Executive SUV',
    badge: 'Premium',
    badgeClass: 'bg-primary-container text-on-primary',
    seats: '7+1 Seats',
    bags: '5 Bags',
    ac: 'Climate Control',
    ctaLabel: 'Select Innova Crysta',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBbxBXOLRlfQVTlgUroVnwPneq4Kbw6LFaGca6X6A8o4ky4qkffTmrJvJp6MRjRC-zeLIH_YkPRSd3z4sOm70OSjAvbewqlk_PlmbRc8CHxYypusZzMSNhNdCU8MJZw8cuN0nu06g2ZWE1yeeitFvMHSXeOZ87J7HpObRSFbmexhnF7jge22aPi1SWDujhOpCWdA4coGAGmTgBE8R01-OR0OUJWTbak_Eaw9CqC1g',
    alt: 'Toyota Innova Crysta',
  },
];

export const SALKANPUR_DETAIL: DestinationDetailData = {
  slug: 'salkanpur-dham',
  name: 'Salkanpur Dham',
  heroTitle: 'Bhopal to Salkanpur Dham Cab Service',
  heroBadge: 'REVERED SHAKTI SHRINE NEAR BHOPAL',
  heroSubtitle:
    'Comfortable same-day round-trip and darshan cab packages from Bhopal to Maa Vindhyavasini Beejasan Devi Temple at Salkanpur Dham.',
  heroImage: '/src/assets/images/salkanpur.jpg',
  heroAlt: 'Maa Vindhyavasini Beejasan Devi Shrine at Salkanpur Dham',
  distance: '80 km',
  travelTime: '2 hrs',
  highway: 'NH 46 & SH 67',
  startingFare: '₹1,499',
  overviewTitle: 'Discover Salkanpur Dham: Maa Vindhyavasini Beejasan Devi',
  overviewPara1:
    'Perched atop a scenic 800-foot hillock in Sehore district near Rehti, Salkanpur Dham is one of the most revered Devi temples in Madhya Pradesh. Dedicated to Maa Vindhyavasini Beejasan Devi, the shrine attracts thousands of devotees from Bhopal and across central India, especially during Navratri and weekend family darshans.',
  overviewPara2:
    'With OM TOUR AND TRAVELS, families and senior citizens enjoy smooth doorstep pickups in Bhopal, courteous drivers familiar with Salkanpur parking and ropeway access, and unhurried return wait times.',
  routeTitle: 'Bhopal to Salkanpur Dham Route',
  routeBadge: 'Scenic Countryside Drive',
  routeSteps: [
    {
      title: 'Bhopal (Pickup Point)',
      meta: '0 km • Start',
      description:
        'Doorstep pickup from Rani Kamalapati Station, Bhopal Junction, Kolar Road, MP Nagar, or your residence.',
      tone: 'start',
    },
    {
      title: 'Obedullaganj & Rehti (NH 46 & SH 67)',
      meta: '~58 km • 1 hr 20 mins',
      description:
        'Smooth highway stretch passing forested hills near Ratapani with clean tea and refreshment stops.',
      tone: 'mid',
    },
    {
      title: 'Salkanpur Dham (Temple Base / Parking)',
      meta: '80 km • ~2 hrs',
      description:
        'Drop-off right near the ropeway boarding zone and temple stairway entrance with flexible return waiting.',
      tone: 'end',
    },
  ],
  attractionsHeading: 'Darshan & Nearby Highlights',
  attractionsSubtext:
    'Plan a peaceful half-day or full-day family pilgrimage with optional stops along the Narmada belt.',
  attractions: [
    {
      name: 'Maa Beejasan Devi Temple',
      tag: 'Devi Dham',
      description:
        'The sacred hilltop sanctum of Maa Vindhyavasini Beejasan Devi, celebrated for peaceful morning and evening aarti.',
      rate: 'From ₹1,499',
      image: '/src/assets/images/salkanpur.jpg',
      alt: 'Maa Vindhyavasini Beejasan Devi Shrine at Salkanpur Dham',
    },
    {
      name: 'Ropeway & Hilltop Viewpoint',
      tag: 'Scenic Access',
      description:
        'Convenient aerial ropeway and well-paved stairway offering panoramic views over the Satpura-Vindhya plains.',
      rate: 'Same-Day Return',
      image: '/src/assets/images/suv-tavera-rental-service.jpeg',
      alt: 'Family SUV transport to Salkanpur Dham ropeway base',
    },
    {
      name: 'Group & Family Pilgrimage Fleet',
      tag: 'SUV / Tempo',
      description:
        'Spacious Tavera, Ertiga, Innova Crysta, or Tempo Traveller options ideal for joint families and temple groups.',
      rate: 'Best Group Rate',
      image: '/src/assets/images/tempo-traveller.jpg',
      alt: 'Force Tempo Traveller for Salkanpur Dham group pilgrimage',
    },
  ],
};

export function getDestinationDetail(slug: string): DestinationDetailData {
  if (!slug || slug === 'ujjain' || slug === 'ujjain-city') {
    return UJJAIN_DETAIL;
  }
  if (slug === 'salkanpur-dham') {
    return SALKANPUR_DETAIL;
  }
  const found = DESTINATIONS_HUB.find((d) => d.slug === slug);
  if (!found) {
    return UJJAIN_DETAIL;
  }

  const tempoImage =
    AVAILABLE_VEHICLES.find((v) => v.id === 'tempo-traveller')?.image || '/src/assets/images/tempo-traveller.jpg';

  return {
    slug: found.slug,
    name: found.name,
    heroTitle: `Bhopal to ${found.name} Cab Service`,
    heroBadge: 'CURATED MADHYA PRADESH ROUTE',
    heroSubtitle: `Comfortable, punctual, and reliable outstation taxis from Bhopal to ${found.name}, Madhya Pradesh.`,
    heroImage: found.image,
    heroAlt: found.alt,
    distance: found.distance,
    travelTime: found.estTime,
    highway: found.highway || 'MP State & National Highway',
    startingFare: 'On Request',
    overviewTitle: `Discover ${found.name}`,
    overviewPara1: `${found.intro} Travelling from Bhopal by private cab gives your family or group complete flexibility over departure timings, sightseeing stops, and comfortable return schedules.`,
    overviewPara2:
      'With OM TOUR AND TRAVELS, vehicles are arranged through trusted associated owners and experienced drivers familiar with Madhya Pradesh highways, local routes, and clean rest stops.',
    routeTitle: `Bhopal to ${found.name} Route`,
    routeBadge: 'Doorstep Pickup in Bhopal',
    routeSteps: [
      {
        title: 'Bhopal (Pickup Point)',
        meta: '0 km • Start',
        description:
          'Doorstep pickup from Rani Kamalapati Station, Bhopal Junction, Raja Bhoj Airport, or your residence.',
        tone: 'start',
      },
      {
        title: 'Highway Mid-Point Stopover',
        meta: 'En Route',
        description:
          'Planned refreshment breaks at clean highway restaurants and fuel stations along the route.',
        tone: 'mid',
      },
      {
        title: `${found.name} (Destination)`,
        meta: `${found.distance} • ${found.estTime}`,
        description: `Direct drop-off at your hotel, temple, resort, or key sightseeing point in ${found.name}.`,
        tone: 'end',
      },
    ],
    attractionsHeading: `Explore ${found.name} & Nearby`,
    attractionsSubtext:
      'Customize your itinerary with flexible waiting and local sightseeing coverage arranged through our Bhopal desk.',
    attractions: [
      {
        name: `${found.name} Core Sightseeing`,
        tag: 'Primary Circuit',
        description: found.intro,
        rate: 'Custom Quote',
        image: found.image,
        alt: found.alt,
      },
      {
        name: 'Flexible Return & Local Coverage',
        tag: 'Day Package',
        description: `Dedicated chauffeur and sanitized AC vehicle at your disposal across ${found.name} and surrounding landmarks.`,
        rate: 'Per-Km / Package',
        image: UJJAIN_DETAIL.attractions[1].image,
        alt: 'Local sightseeing transfer',
      },
      {
        name: 'Group & Family Tour Option',
        tag: 'SUV / Tempo',
        description: `Upgrade to an Ertiga, Tavera, Scorpio, Innova Crysta, or Tempo Traveller for larger families visiting ${found.name}.`,
        rate: 'Best Group Rate',
        image: tempoImage,
        alt: 'Tempo Traveller group vehicle',
      },
    ],
  };
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    number: 1,
    title: '1. Local Bhopal Taxi',
    badge: 'City Rides',
    icon: 'local_taxi',
    description:
      'Comfortable point-to-point and hourly rental cabs for daily commutes, business meetings, shopping, and errands across Bhopal.',
    modalLabel: 'Local Bhopal Taxi',
  },
  {
    number: 2,
    title: '2. Outstation Taxi',
    badge: 'Intercity',
    icon: 'add_road',
    description:
      'Reliable highway-ready sedans and SUVs from Bhopal to Indore, Ujjain, Jabalpur, Gwalior, Pachmarhi, and neighboring states.',
    modalLabel: 'Outstation Taxi',
  },
  {
    number: 3,
    title: '3. One-Way Cab Booking',
    badge: 'Pay One-Way',
    icon: 'trending_flat',
    description:
      'Cost-effective single-direction drops where you pay only for the distance traveled—ideal for Bhopal–Indore and Bhopal–Ujjain routes.',
    modalLabel: 'One-Way Cab Booking',
  },
  {
    number: 4,
    title: '4. Round-Trip Cab Booking',
    badge: 'Return Included',
    icon: 'sync_alt',
    description:
      'Dedicated vehicle and chauffeur at your disposal for same-day or multi-day return journeys with flexible waiting and sightseeing stops.',
    modalLabel: 'Round-Trip Cab Booking',
  },
  {
    number: 5,
    title: '5. Religious Tour Transportation',
    badge: 'Pilgrimage',
    icon: 'temple_hindu',
    description:
      'Peaceful, respectful travel arrangements for Mahakaleshwar (Ujjain), Omkareshwar, Sanchi Stupa, Maihar, and Chitrakoot yatras.',
    modalLabel: 'Religious Tour Transportation',
  },
  {
    number: 6,
    title: '6. Family Travel',
    badge: 'Spacious & Safe',
    icon: 'family_restroom',
    description:
      'Clean, child- and senior-friendly 6- and 7-seater SUVs (Innova Crysta, Ertiga) with ample luggage space for memorable family vacations.',
    modalLabel: 'Family Travel',
  },
  {
    number: 7,
    title: '7. Group Transportation',
    badge: 'Tempo & Coaches',
    icon: 'airport_shuttle',
    description:
      '12- to 26-seater Tempo Travellers and luxury coaches for corporate offsites, wedding guests, school excursions, and group tours.',
    modalLabel: 'Group Transportation',
  },
  {
    number: 8,
    title: '8. Airport Pickup and Drop',
    badge: 'Raja Bhoj Airport',
    icon: 'flight_takeoff',
    description:
      'Punctual, flight-tracked pickups and drops at Raja Bhoj International Airport (BHO) with meet-and-greet assistance and luggage support.',
    modalLabel: 'Airport Pickup and Drop',
  },
  {
    number: 9,
    title: '9. Railway Station Transfers',
    badge: 'RKMP & Bhopal Jn',
    icon: 'train',
    description:
      'Hassle-free transfers to and from Rani Kamalapati (RKMP) and Bhopal Junction railway stations, day or night, with zero waiting stress.',
    modalLabel: 'Railway Station Transfers',
  },
  {
    number: 10,
    title: '10. Madhya Pradesh Sightseeing',
    badge: 'Curated Packages',
    icon: 'landscape',
    description:
      'Explore the Heart of Incredible India with custom itineraries covering Sanchi, Bhimbetka, Pachmarhi, Khajuraho, Bandhavgarh, Kanha, and Mandu—complete with knowledgeable local chauffeurs.',
    modalLabel: 'Madhya Pradesh Sightseeing',
    featured: true,
  },
];
