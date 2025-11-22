import React from 'react';
import { MenuItem, LocationItem, FeatureItem } from './types';
import { Heart, ShieldCheck, Sparkles, Users } from 'lucide-react';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Normal Avil Milk",
    description: "The authentic classic. Roasted rice flakes, milk, banana & peanuts.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Horlicks Avil Milk",
    description: "A malty twist to the traditional recipe. Creamy and nostalgic.",
    image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Boost Avil Milk",
    description: "Energy packed malty goodness blended with crispy flakes.",
    image: "https://images.unsplash.com/photo-1624552184280-9e9631bbeee9?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Oreo Avil Milk",
    description: "Crunchy Oreo bits meet traditional Avil Milk. A modern favorite.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop",
    isNew: true
  },
  {
    id: 5,
    name: "Chocolate Avil Milk",
    description: "Rich cocoa infused milk layered with chocolate sauce.",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Premium Cashew",
    description: "Loaded with premium cashews and rich dried fruits.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 7,
    name: "Butterscotch Mix",
    description: "Sweet butterscotch pearls with a caramel drizzle.",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 8,
    name: "Special Falooda",
    description: "Our signature dessert drink with jelly, vermicelli and ice cream.",
    image: "https://images.unsplash.com/photo-1626078299034-7bb664c8d45f?q=80&w=600&auto=format&fit=crop"
  }
];

export const LOCATIONS: LocationItem[] = [
  {
    id: 1,
    name: "Kandala",
    tag: "Main Branch",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Pexhumoodu",
    tag: "Second Branch",
    image: "https://images.unsplash.com/photo-1445116572660-d3816494b24c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Malaynkeezh",
    tag: "Third Branch",
    image: "https://images.unsplash.com/photo-1497248881512-6ad7d8329bed?q=80&w=600&auto=format&fit=crop"
  }
];

export const FEATURES: FeatureItem[] = [
  {
    id: 1,
    title: "Made with Love",
    icon: <Heart className="w-8 h-8 text-white" />
  },
  {
    id: 2,
    title: "Premium Ingredients",
    icon: <Sparkles className="w-8 h-8 text-white" />
  },
  {
    id: 3,
    title: "Hygienic Preparation",
    icon: <ShieldCheck className="w-8 h-8 text-white" />
  },
  {
    id: 4,
    title: "Loved by 1000+",
    icon: <Users className="w-8 h-8 text-white" />
  }
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop", // Oreo
  "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600&auto=format&fit=crop", // Falooda
  "https://images.unsplash.com/photo-1626078299034-7bb664c8d45f?q=80&w=600&auto=format&fit=crop", // Thick
  "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop", // Classic
  "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?q=80&w=600&auto=format&fit=crop", // Horlicks
  "https://images.unsplash.com/photo-1541658016709-82535e94bc69?q=80&w=600&auto=format&fit=crop", // Choco
  "https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=600&auto=format&fit=crop", // Butterscotch
  "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=600&auto=format&fit=crop", // Ingredients
  "https://images.unsplash.com/photo-1550950158-d0d960dff51b?q=80&w=600&auto=format&fit=crop", // Outdoor
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600&auto=format&fit=crop"  // Drink close
];