/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  category: string; // '1 Day', '2 Day', ..., '8 Day'
  image: string;
  highlights: string[];
}

export interface TemplePackage {
  id: string;
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  description: string;
  subcategory: "Navagraha Temple Packages" | "Coimbatore Temple Packages" | "Pilgrimage Tour Packages";
  image: string;
  highlights: string[];
  templesVisited: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  packageType?: string;
  packageName?: string;
  date?: string;
  passengers?: number;
  message: string;
}
