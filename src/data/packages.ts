/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TourPackage, TemplePackage, Testimonial } from "../types";

export const TOUR_PACKAGES: TourPackage[] = [
  // 1 Day Tour Packages
  {
    id: "1d-coimbatore-local",
    name: "Coimbatore Local Heritage & Adiyogi Gateways",
    duration: "1 Day (12 Hours)",
    price: 1800,
    originalPrice: 2400,
    rating: 4.8,
    reviewsCount: 145,
    description: "Discover the Manchester of South India. Enjoy private cab tours covering the magnificent 112-ft Adiyogi Shiva bust, Marudhamalai Temple, Perur Pateeswarar Temple, and Gass Forest Museum with a premium local guide.",
    category: "1 Day Tour",
    image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&q=80&w=800",
    highlights: ["VIP Darshan at Marudhamalai Temple", "Enchanting sunset viewing at Adiyogi", "A/C Sedan with expert local driver", "Traditional South Indian Lunch included"]
  },
  {
    id: "1d-ooty-coonoor",
    name: "Scenic Ooty & Coonoor Hill Escape",
    duration: "1 Day (14 Hours)",
    price: 2500,
    originalPrice: 3200,
    rating: 4.9,
    reviewsCount: 220,
    description: "A refreshing single-day getaway from Coimbatore into the misty Nilgiris. Visit Ooty Botanical Garden, Rose Garden, scenic Pykara waterfalls, and enjoy the breath-taking views of Dolphin's Nose in Coonoor.",
    category: "1 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Nilgiri Toy Train brief travel (Subject to availability)", "Pykara Lake speedboating experience", "Stunning panoramic vistas at Doddabetta Peak", "Coimbatore hotel pickup and drop"]
  },

  // 2 Day Tour Packages
  {
    id: "2d-kodaikanal-magic",
    name: "Misty Kodaikanal Leisure Escape",
    duration: "2 Days & 1 Night",
    price: 5200,
    originalPrice: 6500,
    rating: 4.7,
    reviewsCount: 98,
    description: "Embark on an enchanting weekend trip to Kodaikanal, the Princess of Hill Stations. Relax by the star-shaped Kodai Lake, walk through the foggy Pine Forests, explore Bryant Park, and enjoy spectacular views from Coaker's Walk.",
    category: "2 Day Tour",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    highlights: ["Overnight stay in a premium hillside resort", "Row-boat ride on serene Kodai Lake", "Tour of mystical Guna Caves and Pillar Rocks", "Scenic Western Ghats mountain driving"]
  },
  {
    id: "2d-rameshwaram-dhanushkodi",
    name: "Holy Rameshwaram & Dhanushkodi Tour",
    duration: "2 Days & 1 Night",
    price: 5800,
    originalPrice: 7200,
    rating: 4.9,
    reviewsCount: 310,
    description: "Embark on a spiritual journey to Rameshwaram, crossing the iconic Pamban Bridge. Take a holy dip in the 22 architectural tirthas, perform prayers at Ramanathaswamy Temple, and witness the ghost town of Dhanushkodi where the oceans merge.",
    category: "2 Day Tour",
    image: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=800",
    highlights: ["Pamban Bridge panoramic photography walk", "Jeep excursion of Dhanushkodi beach ruins", "Holy bath and VIP main temple entry", "Clean Deluxe hotel accommodation, double sharing"]
  },

  // 3 Day Tour Packages
  {
    id: "3d-munnar-thekkady",
    name: "Munnar Hills & Thekkady Wildlife Sanctuary",
    duration: "3 Days & 2 Nights",
    price: 8900,
    originalPrice: 11500,
    rating: 4.8,
    reviewsCount: 165,
    description: "Immerse yourself in Keralan bliss. Explore sprawling tea plantations in Munnar, take a boat cruise to observe wild elephants in Periyar Lake, watch authentic Kathakali performances, and stroll through aromatic spice gardens.",
    category: "3 Day Tour",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=800",
    highlights: ["2 Nights in a premium treehouse or luxury tea-resort", "Guided Periyar lake boating and elephant spotting", "Mattupetty Dam and Echo Point sightseeing", "Ayurvedic Spa voucher included"]
  },
  {
    id: "3d-pondicherry-heritage",
    name: "French Riviera of the East - Pondicherry Tour",
    duration: "3 Days & 2 Nights",
    price: 7900,
    originalPrice: 9900,
    rating: 4.7,
    reviewsCount: 121,
    description: "Indulge in French-colonial heritage, cobblestone streets, and pristine beaches. Walk through the charming White Town, find spiritual serenity at Auroville's Matrimandir, and enjoy a seaside sunset dinner along Paradise Beach.",
    category: "3 Day Tour",
    image: "https://images.unsplash.com/photo-1582234372722-50d7ccc30e4a?auto=format&fit=crop&q=80&w=800",
    highlights: ["Auroville peaceful globule viewing", "Sunset boating to Paradise Beach private island", "French Quarter heritage walking tour", "Stays at highly-rated boutique hotels"]
  },

  // 4 Day Tour Packages
  {
    id: "4d-kerala-backwaters",
    name: "Classic Kerala Backwaters & Houseboat Dream",
    duration: "4 Days & 3 Nights",
    price: 12500,
    originalPrice: 15900,
    rating: 4.9,
    reviewsCount: 180,
    description: "A breathtaking wander through Kumarakom, Alleppey, and Cochin. Spend an entire day floating on a luxury private houseboat cruising the palm-fringed Vembanad Lake, eating delicious Keralan sea-basses, and seeing traditional coir making.",
    category: "4 Day Tour",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
    highlights: ["All-inclusive Luxury Houseboat stay with private chef", "Scenic Fort Kochi Chinese fishing nets visit", "Authentic Kumarakom bird sanctuary tour", "Traditional banana leaf meals"]
  },

  // 5 Day Tour Packages
  {
    id: "5d-royal-coorg-mysore",
    name: "Royal Heritage of Mysore & Lush Coorg Hills",
    duration: "5 Days & 4 Nights",
    price: 15500,
    originalPrice: 19800,
    rating: 4.8,
    reviewsCount: 142,
    description: "Witness the unmatched royal opulence of Mysore Palace combined with the misty organic coffee estates of Coorg, the Scotland of India. Tour Golden Temple (Bylakuppe), Abbey Falls, and experience river rafting.",
    category: "5 Day Tour",
    image: "https://images.unsplash.com/photo-1600100397561-4e3de90bd48b?auto=format&fit=crop&q=80&w=800",
    highlights: ["Grand Mysore Palace night illumination check", "Dubare Elephant Camp interaction", "Tibetan Golden Temple walk-through", "Fascinating organic coffee plantation tour"]
  },

  // 6 Day Tour Packages
  {
    id: "pkg-6day-1",
    name: "Coimbatore - Ooty - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 18900,
    originalPrice: 23900,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-2",
    name: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 21800,
    originalPrice: 26800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-3",
    name: "Coimbatore - Ooty - Munnar - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 22800,
    originalPrice: 27800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-4",
    name: "Coimbatore - Kodaikanal - Munnar - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 22800,
    originalPrice: 27800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-5",
    name: "Coimbatore - Ooty - Kodaikanal - Madurai",
    duration: "6 Days & 5 Nights",
    price: 23800,
    originalPrice: 28800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-6",
    name: "Coimbatore - Munnar - Thekkady - Kumarakom - Cochin - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 24950,
    originalPrice: 29950,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-7",
    name: "Coimbatore - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 25200,
    originalPrice: 30200,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-8",
    name: "Coimbatore - Ooty - Coorg - Mysore - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 25400,
    originalPrice: 30400,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-9",
    name: "Coimbatore - Ooty - Kodaikanal - Munnar - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 25800,
    originalPrice: 30800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-10",
    name: "Coimbatore - Ooty - Mysore - Bangalore",
    duration: "6 Days & 5 Nights",
    price: 25800,
    originalPrice: 30800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-11",
    name: "Coimbatore - Ooty - Wayanad - Coorg - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 25800,
    originalPrice: 30800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-12",
    name: "Coimbatore - Kodaikanal - Munnar - Thekkady - Alleppey - Cochin - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 25800,
    originalPrice: 30800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-13",
    name: "Bangalore - Mysore - Ooty - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 26800,
    originalPrice: 31800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-14",
    name: "Coimbatore - Ooty - Coorg - Mysore - Bangalore",
    duration: "6 Days & 5 Nights",
    price: 28100,
    originalPrice: 33100,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-15",
    name: "Coimbatore - Kodaikanal - Ooty - Mysore - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 28100,
    originalPrice: 33100,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-16",
    name: "Coimbatore - Munnar - Thekkady - Kovalam - Trivandrum - Coimbatore",
    duration: "6 Days & 5 Nights",
    price: 28800,
    originalPrice: 33800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-17",
    name: "Coimbatore - Ooty - Wayanad - Coorg - Bangalore",
    duration: "6 Days & 5 Nights",
    price: 29800,
    originalPrice: 34800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-18",
    name: "Bangalore - Mysore - Ooty - Bangalore",
    duration: "6 Days & 5 Nights",
    price: 29800,
    originalPrice: 34800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-6day-19",
    name: "Coimbatore - Kodaikanal - Ooty - Mysore - Bangalore",
    duration: "6 Days & 5 Nights",
    price: 30800,
    originalPrice: 35800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 6-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "6 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },

  // 7 Day Tour Packages
  {
    id: "7d-grand-tamil-nadu",
    name: "Grand Tamil Nadu Royal Heritage Trail",
    duration: "7 Days & 6 Nights",
    price: 22000,
    originalPrice: 28500,
    rating: 4.8,
    reviewsCount: 110,
    description: "Immerse yourself deep in structural masterworks. Traverse through Chennai, Mahabalipuram shore temples, Pondicherry, Chidambaram, the Great Living Chola Temples of Tanjore, the royal mansions of Chettinad, and the cultural heart of Madurai.",
    category: "7 Day Tour",
    image: "https://images.unsplash.com/photo-1580834316235-950795c6439e?auto=format&fit=crop&q=80&w=800",
    highlights: ["Guided historic walks at Mahabalipuram", "Marveling Tanjavur Brihadeeswarar architectural dome", "Sampling authentic spicy 7-course Chettinad feasts", "VIP Meenakshi Amman Temple morning rituals"]
  },

  // 8 Day Tour Packages
  {
    id: "8d-ultimate-south-india",
    name: "The Ultimate South India Wonders Explorer",
    duration: "8 Days & 7 Nights",
    price: 27500,
    originalPrice: 35000,
    rating: 5.0,
    reviewsCount: 340,
    description: "An incredible classic grand circuit designed for international and outbound tourists. Combines Bangalore garden walks, Mysore dynamic palaces, Coorg's misty peaks, Ooty botanic escapes, Cochin fishing nets, Alleppey backwater houseboats, and Trivandrum's beach horizons.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800",
    highlights: ["Absolute highlights of Karnataka, Tamil Nadu & Kerala", "Includes standard domestic flight or high speed train connectivity", "Premium 4-star boutique hotel arrangements", "Dedicated English/Hindi/Tamil speaking specialist tour guide"]
  },
  {
    id: "pkg-8day-1",
    name: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    duration: "8 Days & 7 Nights",
    price: 26800,
    originalPrice: 31800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-2",
    name: "Coimbatore - Ooty - Mysore - Bangalore",
    duration: "8 Days & 7 Nights",
    price: 30800,
    originalPrice: 35800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-3",
    name: "Coimbatore - Ooty - Munnar - Thekkady - Alleppey - Coimbatore",
    duration: "8 Days & 7 Nights",
    price: 31800,
    originalPrice: 36800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-4",
    name: "Coimbatore - Ooty - Kodaikanal - Munnar - Alleppey - Coimbatore",
    duration: "8 Days & 7 Nights",
    price: 33400,
    originalPrice: 38400,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-5",
    name: "Coimbatore - Ooty - Kodaikanal - Munnar - Alleppey - Kovalam - Cochin - Coimbatore",
    duration: "8 Days & 7 Nights",
    price: 35800,
    originalPrice: 40800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-6",
    name: "Coimbatore - Ooty - Munnar - Alleppey - Kovalam - Kanyakumari - Trivandrum",
    duration: "8 Days & 7 Nights",
    price: 36800,
    originalPrice: 41800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-7",
    name: "Bangalore - Mysore - Coorg - Ooty - Coimbatore",
    duration: "8 Days & 7 Nights",
    price: 37800,
    originalPrice: 42800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-8",
    name: "Bangalore - Mysore - Ooty - Kodaikanal - Coimbatore",
    duration: "8 Days & 7 Nights",
    price: 39800,
    originalPrice: 44800,
    rating: 5.0,
    reviewsCount: 100,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "A/C vehicle with expert driver", "Comfortable accommodations", "Local sightseeing included"]
  }
,
  // 8 Day Tour Packages
  {
    id: "pkg-8day-1",
    name: "Coimbatore - Ooty - Kodaikanal - Coimbatore",
    duration: "8 Day Packages",
    price: 26800,
    originalPrice: 31800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-2",
    name: "Coimbatore - Ooty - Mysore - Bangalore",
    duration: "8 Day Packages",
    price: 30800,
    originalPrice: 35800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-3",
    name: "Coimbatore - Ooty - Munnar - Thekkady - Alleppey - Coimbatore",
    duration: "8 Day Packages",
    price: 31800,
    originalPrice: 36800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-4",
    name: "Coimbatore - Ooty - Kodaikanal - Munnar - Alleppey - Coimbatore",
    duration: "8 Day Packages",
    price: 33400,
    originalPrice: 38400,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-5",
    name: "Coimbatore - Ooty - Kodaikanal - Munnar - Alleppey - Kovalam - Cochin - Coimbatore",
    duration: "8 Day Packages",
    price: 35800,
    originalPrice: 40800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-6",
    name: "Coimbatore - Ooty - Munnar - Alleppey - Kovalam - Kanyakumari - Trivandrum",
    duration: "8 Day Packages",
    price: 36800,
    originalPrice: 41800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-7",
    name: "Bangalore - Mysore - Coorg - Ooty - Coimbatore",
    duration: "8 Day Packages",
    price: 37800,
    originalPrice: 42800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  },
  {
    id: "pkg-8day-8",
    name: "Bangalore - Mysore - Ooty - Kodaikanal - Coimbatore",
    duration: "8 Day Packages",
    price: 39800,
    originalPrice: 44800,
    rating: 5.0,
    reviewsCount: 150,
    description: "Enjoy a memorable 8-day tour package across scenic destinations with comfortable rides and expert guides.",
    category: "8 Day Tour",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    highlights: ["Customizable Itinerary", "8 Car Available", "Comfortable accommodations", "Local sightseeing included"]
  }
];

export const TEMPLE_PACKAGES: TemplePackage[] = [
  // Navagraha Temple Packages
  {
    id: "temp-navagraha-deluxe",
    name: "Divine Kumbakonam Navagraha Temple Tour",
    duration: "3 Days & 2 Nights",
    price: 8500,
    originalPrice: 11000,
    rating: 4.9,
    reviewsCount: 412,
    description: "The most sacred pilgrimage circuit covering the 9 planets (Navagraha) temples. Based out of traditional Kumbakonam. Conducted with fully guided rituals, taking care of specific timing for each planet's planet-shakti.",
    subcategory: "Navagraha Temple Packages",
    image: "https://images.unsplash.com/photo-1608958416715-dd03d09a7b97?auto=format&fit=crop&q=80&w=800",
    highlights: [
      "Guided ritual walk at each of the 9 celestial planetary temples",
      "Traditional South Indian vegetarian sattvik meals daily",
      "Experienced Purohit assistance for optional planetary-remedy (pariharam) pujas",
      "A/C vehicle on-call with pickup from Kumbakonam/Trichy railway station"
    ],
    templesVisited: [
      "Suryanar Kovil (Sun)",
      "Thingalur Kailasanathar (Moon)",
      "Vaitheeswaran Kovil (Mars)",
      "Thiruvenkadu Swetharanyeswarar (Mercury)",
      "Alangudi Apatsahayesvarar (Jupiter)",
      "Kanjanoor Agneeswarar (Venus)",
      "Thirunallar Saniswaran (Saturn)",
      "Thirunageswaram Naganathar (Rahu)",
      "Keezhaperumpallam Naganathar (Kethu)"
    ]
  },

  // Coimbatore Temple Packages
  {
    id: "temp-coimbatore-spiritual",
    name: "Coimbatore Local Kshetra & Adiyogi Experience",
    duration: "1 Day (14 Hours)",
    price: 1999,
    originalPrice: 2600,
    rating: 4.8,
    reviewsCount: 189,
    description: "Explore Coimbatore's profound spiritual centers in comfortable private cabs. Features quiet reflection time at the world-famous Adiyogi Isha Center, Marudhamalai Murugan, and Perur Pateeswarar Temple.",
    subcategory: "Coimbatore Temple Packages",
    image: "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&q=80&w=800",
    highlights: [
      "Attend the powerful Sound and Light show at Isha Adiyogi Center",
      "Climb Marudhamalai Hill Temple with special quick-entry tickets",
      "Inspect the 1000-year-old stone sculptures of Kanaka Sabhai at Perur Temple",
      "Visit Eachanari Vinayagar Temple for Ganesha's morning arati"
    ],
    templesVisited: [
      "Adiyogi Isha Yoga Center (Dhyanalinga & Linga Bhairavi)",
      "Marudhamalai Hill Subramanyaswamy Temple",
      "Perur Pateeswarar Ancient Shiva Temple",
      "Eachanari Vinayagar Temple"
    ]
  },
  {
    id: "temp-vellingiri-hills",
    name: "Vellingiri Hill Trek & Isha Spiritual Confluence",
    duration: "2 Days & 1 Night",
    price: 3900,
    originalPrice: 4900,
    rating: 4.7,
    reviewsCount: 88,
    description: "A highly curated package combining a stay at the base of the divine Vellingiri Mountains (The South Kailash), a guided spiritual hike of the 7 hills during season, and visits to the adjacent Isha Yoga Center.",
    subcategory: "Coimbatore Temple Packages",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800",
    highlights: [
      "Expert safety guides for the sacred 7 hills Vellingiri Trek",
      "Basecamp overnight cottage stay with hot spring baths",
      "Guided integration and dip in Theerthakund water pool at Isha",
      "Traditional energy-boosting herbal drinks and nutritious diet meals"
    ],
    templesVisited: [
      "Vellingiri Hilltop Swayambhu Shiva Lord temple",
      "Vellingiri Base Temple",
      "Isha Dhyanalinga Yogic Temple",
      "Linga Bhairavi Shrine"
    ]
  },

  // Pilgrimage Tour Packages
  {
    id: "temp-south-trinity",
    name: "Divine South India Trinity Pilgrimage",
    duration: "5 Days & 4 Nights",
    price: 13900,
    originalPrice: 17500,
    rating: 4.9,
    reviewsCount: 228,
    description: "Experience the pinnacle of Dravidian spiritual architecture. A profound cultural pilgrimage through Madurai Meenakshi, Rameshwaram Ramanathaswamy sea shores, and the ultimate Land's End Bhagavathy Amman of Kanyakumari.",
    subcategory: "Pilgrimage Tour Packages",
    image: "https://images.unsplash.com/photo-1582234372722-50d7ccc30e4a?auto=format&fit=crop&q=80&w=800",
    highlights: [
      "Special VIP Darshan arrangements at all major temples",
      "Holy Manikarnika well water sprinkles at Rameshwaram",
      "Sunset boat ride to Vivekananda Rock Memorial & Thiruvalluvar Statue",
      "Dedicated, respectful, and veteran regional driver-cum-translator"
    ],
    templesVisited: [
      "Madurai Meenakshi Sundareswarar Temple",
      "Rameshwaram Ramanathaswamy Temple",
      "Kanyakumari Bhagavathy Amman Temple",
      "Suchindram Thanumalayan Swamy Temple",
      "Tiruchendur Murugan Sea Shore Temple"
    ]
  },
  {
    id: "temp-tirupati-vip",
    name: "Tirupati Balaji VIP Darshan Express",
    duration: "2 Days & 1 Night",
    price: 7500,
    originalPrice: 9500,
    rating: 4.9,
    reviewsCount: 540,
    description: "The most trusted express package or spiritual gateway from Chennai or Bangalore directly to the sacred Tirumala Hills for Lord Venkateswara Balaji VIP Darshan, complete with officially sourced quick darshan pass.",
    subcategory: "Pilgrimage Tour Packages",
    image: "https://images.unsplash.com/photo-1608958416715-dd03d09a7b97?auto=format&fit=crop&q=80&w=800",
    highlights: [
      "Guaranteed Special Entry Darshan ($300 ticket equivalent included)",
      "Official GI-tagged Srivari Laddu prasad distributed to each guest",
      "Private vehicle transfer across Tirupati to Tirumala hills and back",
      "Visit Padmavathi Temple at Tiruchanur included"
    ],
    templesVisited: [
      "Tirumala Venkateswara Balaji Temple",
      "Sri Padmavathi Ammavari Temple",
      "Sri Kalahasteeswara Rahu-Ketu Temple"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test1",
    name: "Ramesh Kannan",
    location: "Coimbatore, Tamil Nadu",
    comment: "Excellent service from Murugan Travels! We booked the 3 Days Navagraha Temple package. The guide was incredibly knowledgeable and the vehicle was very clean. They organized VIP entries and took care of our elders so beautifully. Recommend to all!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test2",
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    comment: "We booked the 5 Days Munnar & Alleppey honeymoon package. Murugan Travels staff was constantly in touch, suggesting the best viewpoints. The luxury houseboat stay they arranged was a dream. Splendid experience, highly reliable!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "test3",
    name: "Anand Viswanathan",
    location: "Bangalore, Karnataka",
    comment: "I have traveled with Murugan Travels three times now, twice for local Coimbatore temple tours, and once for the grand Kerala tour. Their drivers are seasoned pros, polite, speak multiple languages, and never rush you at any stop. Top-notch!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  }
];
