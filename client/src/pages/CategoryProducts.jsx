import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

/* ------------------------------------------------------------------
   OPTIONAL REAL PHOTOS
   To show a real photo for a product, put the image inside
   client/public/images/ and add a line here, like this:
   "Paracetamol 500mg Tablets": "/images/paracetamol.jpg",
------------------------------------------------------------------- */
const productImages = {
  // "Paracetamol 500mg Tablets": "/images/paracetamol.jpg",
};

/* ------------------------------------------------------------------
   AUTOMATIC PRODUCT ICONS
   The first rule that matches the product name is used.
------------------------------------------------------------------- */
const iconRules = [
  [/thermometer/, "🌡️"],
  [/stethoscope|blood pressure|\bbp\b/, "🩺"],
  [/glucometer|glucose test|test strips|lancet|test kit/, "🧪"],
  [/oximeter|peak flow|breathing|oxygen|nebulizer|inhaler|steam|respirator/, "🫁"],
  [/eye/, "👁️"],
  [/\bear\b/, "👂"],
  [/mask/, "😷"],
  [/glove/, "🧤"],
  [/syringe|dropper/, "💉"],
  [/wheelchair/, "♿"],
  [/baby walker|stroller|carrier/, "👶"],
  [/walker|walking stick/, "🦯"],
  [/massager|\btens\b|acupressure/, "💆"],
  [/hot water|heating pad|hot pack/, "♨️"],
  [/memory/, "🧠"],
  [/joint|glucosamine|knee|ankle|wrist support|elbow|back support|neck|cervical|calcium/, "🦴"],
  [/scale|analy[sz]er|pedometer/, "⚖️"],
  [/first aid kit|\bkit\b/, "🧰"],
  [/ice pack|cold pack|gel pack|cooling/, "🧊"],
  [/diaper bag|\bbag\b/, "👜"],
  [/diaper|underpad/, "🧷"],
  [/wipes|tissue/, "🧻"],
  [/bandage|plaster|gauze|dressing|tape|splint|sling|stockings|tourniquet|closure|cotton/, "🩹"],
  [/scissors|tweezers|cutter|clipper|safety pins/, "✂️"],
  [/flashlight/, "🔦"],
  [/whistle/, "📣"],
  [/wristband|medical id/, "⌚"],
  [/magnifying/, "🔍"],
  [/measuring/, "🥄"],
  [/pill box|organizer/, "🗃️"],
  [/toothbrush/, "🪥"],
  [/toothpaste|mouthwash|floss|tongue|mouth ulcer/, "🦷"],
  [/cereal|formula|biscuit/, "🥣"],
  [/toy|rattle/, "🧸"],
  [/mosquito/, "🦟"],
  [/socks/, "🧦"],
  [/mittens/, "🧤"],
  [/\bcap\b/, "🧢"],
  [/romper|sleep suit/, "👕"],
  [/bath tub/, "🛁"],
  [/corner/, "🛡️"],
  [/mattress|pillow|blanket/, "🛏️"],
  [/towel|washcloth/, "🧺"],
  [/bottle|sterilizer|warmer|nipple|sippy|pacifier|teether|breast pump|feeding|spoon|bowl|bib/, "🍼"],
  [/face|pimple|toner|serum|sheet/, "🧖"],
  [/soap|body wash|hand wash|shampoo|conditioner|sponge|bath/, "🧼"],
  [/razor|shav|trimmer|beard/, "🪒"],
  [/\bhair\b|comb|biotin/, "💇"],
  [/sunscreen|sunburn/, "☀️"],
  [/\blip\b/, "💄"],
  [/sanitary|panty|menstrual|nursing pads|\bpad\b/, "🌸"],
  [/heel|foot/, "🦶"],
  [/nail/, "💅"],
  [/deodorant|mist/, "🌫️"],
  [/talc|baby powder/, "☁️"],
  [/\bors\b|electrolyte|glucose/, "🥤"],
  [/protein|creatine|bcaa/, "💪"],
  [/omega|fish oil|cod liver/, "🐟"],
  [/flaxseed|primrose/, "🌻"],
  [/vitamin c|amla|orange/, "🍊"],
  [/aloe/, "🌵"],
  [/\btea\b/, "🍵"],
  [/vinegar/, "🍎"],
  [/chyawanprash|honey/, "🍯"],
  [/spirulina|moringa|tulsi|giloy|ashwagandha|triphala|turmeric|ginseng|ginkgo|garlic|herbal|neem|rose water/, "🌿"],
  [/probiotic|prebiotic|fiber/, "🦠"],
  [/antacid|domperidone|pantoprazole|omeprazole|gas relief|simethicone|heartburn|diarrh|laxative|lactulose|digestive|motion sickness/, "🍽️"],
  [/cough|lozenge|throat|expectorant|bronchodilator|cold & flu|sinus|nasal|decongestant|chest rub/, "🤧"],
  [/allergy|cetirizine|loratadine|levocetirizine/, "🌼"],
  [/pain|ibuprofen|aspirin|paracetamol|diclofenac|headache|migraine|muscle/, "🤕"],
  [/sanitizer|burn|itch|rash|calamine|hydrocortisone|bite|sting|antifungal|antibiotic|antiseptic|iodine|peroxide|spirit|alcohol|saline|povidone/, "🧴"],
  [/syrup|suspension|juice|drink|solution|liquid/, "🧪"],
  [/gumm/, "🍬"],
  [/cream|gel|ointment|balm|lotion|jelly|oil/, "🧴"],
  [/capsule|tablet|chewable|zinc|iron|magnesium|selenium|folic/, "💊"],
  [/powder|sachet/, "🥄"]
];

function getIcon(name, fallback) {
  const lower = name.toLowerCase();
  for (const [pattern, emoji] of iconRules) {
    if (pattern.test(lower)) return emoji;
  }
  return fallback;
}

// Each product is written as: [name, price, detail]
const make = (list) =>
  list.map(([name, price, detail]) => ({ name, price, detail }));

const categoryData = {
  medicines: {
    title: "Medicines",
    icon: "💊",
    color: "#e5f5ed",
    products: make([
      ["Paracetamol 500mg Tablets", 25, "Strip of 10 tablets"],
      ["Paracetamol 650mg Tablets", 32, "Strip of 15 tablets"],
      ["Ibuprofen Tablets", 38, "Strip of 10 tablets"],
      ["Aspirin Tablets", 20, "Strip of 14 tablets"],
      ["Cetirizine Tablets", 28, "Strip of 10 tablets"],
      ["Levocetirizine Tablets", 45, "Strip of 10 tablets"],
      ["Loratadine Tablets", 52, "Strip of 10 tablets"],
      ["Antacid Tablets", 40, "Strip of 15 tablets"],
      ["Antacid Liquid", 95, "170 ml bottle"],
      ["Pantoprazole Tablets", 85, "Strip of 15 tablets"],
      ["Omeprazole Capsules", 62, "Strip of 10 capsules"],
      ["Domperidone Tablets", 48, "Strip of 10 tablets"],
      ["ORS Powder", 20, "Single sachet"],
      ["ORS Electrolyte Drink", 35, "200 ml pack"],
      ["Cough Syrup", 85, "100 ml bottle"],
      ["Dry Cough Syrup", 92, "100 ml bottle"],
      ["Herbal Cough Syrup", 110, "100 ml bottle"],
      ["Cough Lozenges", 30, "Pack of 10"],
      ["Honey Throat Lozenges", 35, "Pack of 10"],
      ["Cold & Flu Tablets", 60, "Strip of 10 tablets"],
      ["Nasal Decongestant Drops", 70, "10 ml bottle"],
      ["Saline Nasal Spray", 120, "20 ml bottle"],
      ["Steam Inhalation Balm", 65, "25 g jar"],
      ["Pain Relief Gel", 110, "30 g tube"],
      ["Pain Relief Spray", 190, "55 g can"],
      ["Muscle Relief Balm", 75, "25 g jar"],
      ["Diclofenac Gel", 98, "30 g tube"],
      ["Antiseptic Cream", 70, "20 g tube"],
      ["Antifungal Cream", 88, "15 g tube"],
      ["Antibiotic Ointment", 82, "10 g tube"],
      ["Burn Relief Cream", 105, "20 g tube"],
      ["Anti-Itch Lotion", 96, "60 ml bottle"],
      ["Calamine Lotion", 78, "100 ml bottle"],
      ["Lubricating Eye Drops", 115, "10 ml bottle"],
      ["Ear Drops", 68, "10 ml bottle"],
      ["Anti-Diarrhoeal Tablets", 30, "Strip of 10 tablets"],
      ["Laxative Tablets", 26, "Strip of 10 tablets"],
      ["Lactulose Syrup", 140, "200 ml bottle"],
      ["Digestive Enzyme Syrup", 99, "200 ml bottle"],
      ["Gas Relief Tablets", 34, "Strip of 15 tablets"],
      ["Simethicone Chewable Tablets", 36, "Strip of 10 tablets"],
      ["Motion Sickness Tablets", 42, "Strip of 10 tablets"],
      ["Anti-Allergy Syrup", 79, "60 ml bottle"],
      ["Multi-Symptom Cold Syrup", 88, "60 ml bottle"],
      ["Probiotic Capsules", 160, "Strip of 10 capsules"],
      ["Mouth Ulcer Gel", 58, "15 g tube"],
      ["Antiseptic Mouthwash", 120, "250 ml bottle"],
      ["Chest Rub", 72, "50 g jar"],
      ["Menthol Nasal Inhaler", 45, "Pocket inhaler"],
      ["Glucose Powder", 85, "200 g pack"],
      ["Electrolyte Powder", 40, "Pack of 5 sachets"],
      ["Headache Relief Tablets", 38, "Strip of 10 tablets"],
      ["Migraine Relief Tablets", 90, "Strip of 4 tablets"],
      ["Period Pain Relief Tablets", 44, "Strip of 10 tablets"],
      ["Sore Throat Spray", 135, "30 ml bottle"],
      ["Povidone Iodine Solution", 72, "100 ml bottle"],
      ["Hydrocortisone Cream", 92, "15 g tube"],
      ["Zinc Tablets", 55, "Strip of 15 tablets"],
      ["Paracetamol Syrup", 55, "60 ml bottle"],
      ["Ibuprofen Suspension", 62, "60 ml bottle"],
      ["Cetirizine Syrup", 48, "60 ml bottle"],
      ["ORS Orange Flavour", 22, "Single sachet"],
      ["Anti-Cough Tablets", 40, "Strip of 10 tablets"],
      ["Bronchodilator Syrup", 98, "100 ml bottle"],
      ["Expectorant Syrup", 90, "100 ml bottle"],
      ["Sinus Relief Tablets", 58, "Strip of 10 tablets"],
      ["Heartburn Relief Chewables", 46, "Strip of 12 tablets"],
      ["Rash Cream", 84, "20 g tube"],
      ["Insect Bite Relief Gel", 66, "20 g tube"],
      ["Foot Care Cream", 99, "50 g tube"]
    ])
  },

  healthcare: {
    title: "Healthcare",
    icon: "🩺",
    color: "#fff2dc",
    products: make([
      ["Digital Thermometer", 150, "Fast reading"],
      ["Infrared Forehead Thermometer", 1299, "Non-contact"],
      ["Blood Pressure Monitor", 1450, "Automatic arm type"],
      ["Wrist BP Monitor", 1199, "Compact wrist type"],
      ["Glucometer", 899, "With 10 test strips"],
      ["Glucose Test Strips", 749, "Pack of 50"],
      ["Lancets", 120, "Pack of 100"],
      ["Pulse Oximeter", 999, "Fingertip type"],
      ["Steam Inhaler", 349, "Electric vaporizer"],
      ["Nebulizer", 1799, "Compressor type"],
      ["Hot Water Bag", 199, "Rubber, 2 litre"],
      ["Electric Heating Pad", 599, "3 heat levels"],
      ["Reusable Ice Pack", 249, "Gel type"],
      ["Knee Support", 349, "Elastic, free size"],
      ["Ankle Support", 299, "Elastic, free size"],
      ["Wrist Support", 249, "Adjustable"],
      ["Back Support Belt", 699, "Lumbar support"],
      ["Neck Support Collar", 399, "Soft foam"],
      ["Elbow Support", 279, "Elastic sleeve"],
      ["Cervical Pillow", 899, "Memory foam"],
      ["Walking Stick", 549, "Height adjustable"],
      ["Folding Walker", 1999, "Aluminium frame"],
      ["Folding Wheelchair", 5999, "Steel frame"],
      ["Stethoscope", 699, "Dual head"],
      ["Digital Weighing Scale", 1099, "Up to 180 kg"],
      ["Body Fat Analyzer", 1599, "Smart scale"],
      ["3-Ply Face Masks", 199, "Pack of 50"],
      ["N95 Masks", 249, "Pack of 5"],
      ["Disposable Gloves", 399, "Pack of 100"],
      ["Nitrile Gloves", 349, "Pack of 50"],
      ["Hand Massager", 799, "Electric"],
      ["Foot Massager", 2499, "Electric"],
      ["Back Massager", 1299, "Handheld"],
      ["Acupressure Mat", 699, "With pillow"],
      ["Compression Stockings", 899, "Knee length"],
      ["Adult Diapers Medium", 449, "Pack of 10"],
      ["Adult Diapers Large", 499, "Pack of 10"],
      ["Underpads", 299, "Pack of 10"],
      ["Bed Pan", 399, "Plastic"],
      ["Urine Collection Bag", 99, "2 litre"],
      ["Weekly Medicine Organizer", 149, "7 day box"],
      ["Pill Cutter", 99, "Stainless blade"],
      ["Daily Pill Box", 79, "Pocket size"],
      ["Magnifying Glass", 199, "Handheld"],
      ["Eye Wash Cup", 89, "Reusable"],
      ["Ear Syringe", 79, "Rubber bulb"],
      ["Medicine Dropper", 25, "Glass"],
      ["Medicine Measuring Cup", 30, "30 ml"],
      ["Oral Syringe 10 ml", 20, "Single"],
      ["Syringe 5 ml", 80, "Pack of 10"],
      ["Sterile Gauze Pads", 60, "Pack of 10"],
      ["Surgical Tape", 45, "Roll"],
      ["Crepe Bandage 6 inch", 65, "Roll"],
      ["Elastic Bandage", 80, "Roll"],
      ["Arm Sling", 149, "Adjustable"],
      ["Finger Splint", 129, "Adjustable"],
      ["TENS Pain Relief Device", 1999, "Rechargeable"],
      ["Portable Oxygen Can", 799, "Handy size"],
      ["Respirator Mask Filters", 149, "Pack of 5"],
      ["UV Sanitizer Box", 1499, "Compact"],
      ["Sleep Eye Mask", 149, "Soft fabric"],
      ["Ear Plugs", 99, "Foam, pack of 5 pairs"],
      ["Peak Flow Meter", 599, "Handheld"],
      ["Breathing Exerciser", 449, "Spirometer type"],
      ["Large BP Cuff", 499, "Extra large"],
      ["Thermometer Probe Covers", 99, "Pack of 20"],
      ["Pregnancy Test Kit", 60, "Single test"],
      ["Ovulation Test Kit", 349, "Pack of 5"],
      ["Urine Test Strips", 199, "Pack of 25"],
      ["Digital Pedometer", 399, "Step counter"]
    ])
  },

  "personal-care": {
    title: "Personal Care",
    icon: "🧴",
    color: "#fce9e8",
    products: make([
      ["Hand Sanitizer 200 ml", 55, "200 ml bottle"],
      ["Hand Sanitizer 500 ml", 130, "500 ml bottle"],
      ["Liquid Hand Wash", 85, "250 ml bottle"],
      ["Antibacterial Soap", 90, "Pack of 3"],
      ["Neem Bath Soap", 40, "100 g bar"],
      ["Glycerin Soap", 45, "100 g bar"],
      ["Body Wash", 220, "250 ml bottle"],
      ["Body Lotion", 250, "250 ml bottle"],
      ["Moisturizing Cream", 180, "100 g jar"],
      ["Cold Cream", 120, "100 g jar"],
      ["Face Wash", 175, "100 ml tube"],
      ["Charcoal Face Wash", 199, "100 ml tube"],
      ["Neem Face Wash", 149, "100 ml tube"],
      ["Face Scrub", 210, "100 g tube"],
      ["Sheet Face Mask", 60, "Single sheet"],
      ["Face Toner", 249, "100 ml bottle"],
      ["Vitamin C Face Serum", 499, "30 ml bottle"],
      ["Night Cream", 340, "50 g jar"],
      ["Day Cream SPF 25", 299, "50 g jar"],
      ["Sunscreen SPF 50", 325, "50 g tube"],
      ["Sunscreen Lotion", 410, "100 ml bottle"],
      ["Lip Balm", 99, "4 g stick"],
      ["Tinted Lip Balm", 149, "4 g stick"],
      ["Petroleum Jelly", 60, "100 g jar"],
      ["Aloe Vera Gel", 140, "150 g tube"],
      ["Rose Water", 70, "200 ml bottle"],
      ["Toothpaste", 95, "150 g pack"],
      ["Sensitive Toothpaste", 130, "100 g pack"],
      ["Charcoal Toothpaste", 120, "100 g pack"],
      ["Soft Toothbrush", 40, "Single"],
      ["Medium Toothbrush", 40, "Single"],
      ["Electric Toothbrush", 999, "Rechargeable"],
      ["Mouthwash", 120, "250 ml bottle"],
      ["Dental Floss", 90, "50 m"],
      ["Tongue Cleaner", 35, "Steel"],
      ["Shampoo", 180, "180 ml bottle"],
      ["Anti-Dandruff Shampoo", 210, "180 ml bottle"],
      ["Conditioner", 190, "180 ml bottle"],
      ["Coconut Hair Oil", 110, "200 ml bottle"],
      ["Almond Hair Oil", 150, "200 ml bottle"],
      ["Hair Serum", 249, "100 ml bottle"],
      ["Hair Gel", 120, "100 g jar"],
      ["Hair Comb", 40, "Plastic"],
      ["Hair Brush", 99, "Cushion type"],
      ["Shaving Cream", 85, "70 g tube"],
      ["Shaving Foam", 140, "200 g can"],
      ["Razors", 99, "Pack of 5"],
      ["After Shave Lotion", 160, "100 ml bottle"],
      ["Beard Trimmer", 899, "Rechargeable"],
      ["Beard Oil", 249, "30 ml bottle"],
      ["Deodorant Spray", 199, "150 ml can"],
      ["Roll-on Deodorant", 129, "50 ml bottle"],
      ["Talcum Powder", 110, "200 g tin"],
      ["Body Mist", 249, "120 ml bottle"],
      ["Nail Cutter", 60, "Steel"],
      ["Nail File", 30, "Pack of 2"],
      ["Cotton Buds", 45, "Pack of 100"],
      ["Cotton Pads", 60, "Pack of 80"],
      ["Sanitary Pads Regular", 85, "Pack of 20"],
      ["Sanitary Pads XL", 120, "Pack of 20"],
      ["Panty Liners", 70, "Pack of 30"],
      ["Menstrual Cup", 349, "Medical grade silicone"],
      ["Facial Tissue Box", 80, "100 pulls"],
      ["Wet Wipes", 99, "Pack of 72"],
      ["Hand Cream", 120, "50 g tube"],
      ["Cracked Heel Cream", 110, "50 g tube"],
      ["Body Scrub", 230, "200 g jar"],
      ["Bath Sponge", 50, "Single"],
      ["Hair Removal Cream", 99, "60 g tube"],
      ["Pimple Patches", 120, "Pack of 24"]
    ])
  },

  "baby-care": {
    title: "Baby Care",
    icon: "🍼",
    color: "#f1eaff",
    products: make([
      ["Newborn Diapers", 449, "Pack of 24"],
      ["Small Diapers", 599, "Pack of 40"],
      ["Medium Diapers", 649, "Pack of 40"],
      ["Large Diapers", 699, "Pack of 36"],
      ["XL Diapers", 749, "Pack of 32"],
      ["Pant Diapers Medium", 699, "Pack of 36"],
      ["Pant Diapers Large", 729, "Pack of 34"],
      ["Pant Diapers XL", 759, "Pack of 30"],
      ["Baby Wipes", 140, "Pack of 72"],
      ["Travel Baby Wipes", 45, "Pack of 20"],
      ["Baby Lotion", 210, "200 ml bottle"],
      ["Baby Oil", 160, "200 ml bottle"],
      ["Baby Powder", 130, "200 g tin"],
      ["Baby Soap", 75, "Pack of 2"],
      ["Baby Shampoo", 150, "200 ml bottle"],
      ["Baby Body Wash", 180, "200 ml bottle"],
      ["Baby Cream", 120, "100 g jar"],
      ["Diaper Rash Cream", 130, "50 g tube"],
      ["Baby Massage Oil", 175, "200 ml bottle"],
      ["Baby Sunscreen", 299, "100 ml bottle"],
      ["Feeding Bottle 250 ml", 250, "BPA free"],
      ["Feeding Bottle 120 ml", 199, "BPA free"],
      ["Glass Feeding Bottle", 399, "240 ml"],
      ["Bottle Nipples", 99, "Pack of 2"],
      ["Bottle Brush", 89, "Soft bristles"],
      ["Bottle Sterilizer", 1299, "Electric"],
      ["Bottle Warmer", 999, "Electric"],
      ["Manual Breast Pump", 899, "Silicone cup"],
      ["Electric Breast Pump", 2999, "Rechargeable"],
      ["Nursing Pads", 120, "Pack of 24"],
      ["Nipple Cream", 249, "30 g tube"],
      ["Pacifier", 99, "Silicone"],
      ["Teether", 129, "Cooling gel"],
      ["Sippy Cup", 199, "With handles"],
      ["Baby Spoon Set", 149, "Pack of 3"],
      ["Baby Feeding Bowl", 120, "With lid"],
      ["Baby Bib", 79, "Waterproof"],
      ["Baby Cereal Wheat", 220, "300 g pack"],
      ["Baby Cereal Rice", 210, "300 g pack"],
      ["Infant Formula Stage 1", 550, "400 g tin"],
      ["Infant Formula Stage 2", 560, "400 g tin"],
      ["Baby Biscuits", 60, "150 g pack"],
      ["Baby Thermometer", 199, "Digital"],
      ["Nasal Aspirator", 149, "Soft tip"],
      ["Baby Nail Clipper", 99, "Safety type"],
      ["Baby Comb and Brush Set", 129, "Soft bristles"],
      ["Baby Bath Tub", 599, "Foldable"],
      ["Bath Thermometer", 149, "Floating"],
      ["Baby Towel", 249, "Hooded cotton"],
      ["Baby Washcloth Set", 149, "Pack of 5"],
      ["Baby Blanket", 499, "Soft fleece"],
      ["Baby Mosquito Net", 399, "Foldable"],
      ["Mosquito Repellent Patches", 99, "Pack of 24"],
      ["Baby Mosquito Repellent Cream", 120, "50 g tube"],
      ["Baby Socks", 149, "Pack of 3"],
      ["Baby Mittens", 99, "Pack of 2"],
      ["Baby Cap", 89, "Cotton"],
      ["Baby Romper", 299, "Cotton"],
      ["Baby Sleep Suit", 349, "Cotton"],
      ["Baby Mattress", 1499, "Foam"],
      ["Baby Pillow", 349, "Soft"],
      ["Diaper Bag", 999, "Multi-pocket"],
      ["Changing Mat", 299, "Waterproof"],
      ["Diaper Disposal Bags", 99, "Pack of 50"],
      ["Baby Rattle", 99, "Pack of 2"],
      ["Baby Soft Toy", 249, "Plush"],
      ["Baby Walker", 1299, "Adjustable"],
      ["Baby Carrier", 1499, "Ergonomic"],
      ["Baby Stroller", 3999, "Foldable"],
      ["Corner Safety Guards", 199, "Pack of 8"]
    ])
  },

  vitamins: {
    title: "Vitamins",
    icon: "🍊",
    color: "#e5efff",
    products: make([
      ["Vitamin A Capsules", 120, "Strip of 10 capsules"],
      ["Vitamin B Complex Tablets", 95, "Strip of 15 tablets"],
      ["Vitamin B12 Tablets", 150, "Strip of 10 tablets"],
      ["Vitamin B6 Tablets", 70, "Strip of 15 tablets"],
      ["Folic Acid Tablets", 45, "Strip of 15 tablets"],
      ["Biotin Tablets", 299, "Bottle of 30 tablets"],
      ["Vitamin C Tablets", 140, "Strip of 15 tablets"],
      ["Vitamin C Chewable", 160, "Bottle of 30 tablets"],
      ["Vitamin C + Zinc Tablets", 180, "Strip of 15 tablets"],
      ["Vitamin D3 Capsules", 160, "Strip of 10 capsules"],
      ["Vitamin D3 Drops", 130, "15 ml bottle"],
      ["Vitamin E Capsules", 110, "Strip of 10 capsules"],
      ["Vitamin K2 Capsules", 450, "Bottle of 30 capsules"],
      ["Vitamin D3 + K2 Capsules", 520, "Bottle of 30 capsules"],
      ["Calcium Tablets", 185, "Strip of 15 tablets"],
      ["Calcium + Vitamin D3 Tablets", 220, "Strip of 15 tablets"],
      ["Magnesium Tablets", 260, "Bottle of 30 tablets"],
      ["Zinc Supplement", 120, "Strip of 15 tablets"],
      ["Iron & Folic Acid", 90, "Strip of 15 tablets"],
      ["Iron Syrup", 125, "200 ml bottle"],
      ["Multivitamin Tablets", 299, "Bottle of 30 tablets"],
      ["Multivitamin for Women", 399, "Bottle of 30 tablets"],
      ["Multivitamin for Men", 399, "Bottle of 30 tablets"],
      ["Multivitamin for Seniors", 449, "Bottle of 30 tablets"],
      ["Kids Multivitamin Gummies", 349, "Bottle of 30 gummies"],
      ["Kids Multivitamin Syrup", 165, "200 ml bottle"],
      ["Kids Calcium Syrup", 155, "200 ml bottle"],
      ["Kids Vitamin D Drops", 140, "15 ml bottle"],
      ["Prenatal Multivitamin", 380, "Bottle of 30 tablets"],
      ["Omega-3 Capsules", 499, "Bottle of 60 capsules"],
      ["Fish Oil Capsules", 450, "Bottle of 60 capsules"],
      ["Flaxseed Oil Capsules", 390, "Bottle of 60 capsules"],
      ["Cod Liver Oil Capsules", 360, "Bottle of 60 capsules"],
      ["Evening Primrose Oil", 420, "Bottle of 60 capsules"],
      ["CoQ10 Capsules", 650, "Bottle of 30 capsules"],
      ["Collagen Powder", 899, "250 g pack"],
      ["Collagen Tablets", 749, "Bottle of 30 tablets"],
      ["Glucosamine Tablets", 580, "Bottle of 60 tablets"],
      ["Joint Support Capsules", 640, "Bottle of 60 capsules"],
      ["Hair Skin & Nails Tablets", 480, "Bottle of 60 tablets"],
      ["Biotin Gummies", 399, "Bottle of 30 gummies"],
      ["Iron Gummies", 349, "Bottle of 30 gummies"],
      ["Adult Vitamin Gummies", 399, "Bottle of 30 gummies"],
      ["Probiotic Capsules", 350, "Bottle of 30 capsules"],
      ["Probiotic Sachets", 260, "Pack of 10 sachets"],
      ["Prebiotic Fiber Powder", 320, "200 g pack"],
      ["Whey Protein Powder", 1999, "1 kg pack"],
      ["Plant Protein Powder", 1799, "1 kg pack"],
      ["Creatine Powder", 899, "250 g pack"],
      ["BCAA Powder", 1299, "250 g pack"],
      ["Ashwagandha Capsules", 299, "Bottle of 60 capsules"],
      ["Giloy Tablets", 150, "Bottle of 60 tablets"],
      ["Tulsi Drops", 120, "30 ml bottle"],
      ["Triphala Tablets", 130, "Bottle of 60 tablets"],
      ["Amla Juice", 180, "1 litre bottle"],
      ["Aloe Vera Juice", 195, "1 litre bottle"],
      ["Apple Cider Vinegar", 299, "500 ml bottle"],
      ["Green Tea Bags", 180, "Pack of 25"],
      ["Turmeric Curcumin Capsules", 380, "Bottle of 60 capsules"],
      ["Garlic Capsules", 270, "Bottle of 60 capsules"],
      ["Spirulina Tablets", 340, "Bottle of 60 tablets"],
      ["Moringa Capsules", 310, "Bottle of 60 capsules"],
      ["Immunity Booster Syrup", 190, "200 ml bottle"],
      ["Chyawanprash", 245, "500 g jar"],
      ["Lutein Eye Health Capsules", 560, "Bottle of 30 capsules"],
      ["Memory Support Capsules", 480, "Bottle of 30 capsules"],
      ["Ginkgo Biloba Capsules", 520, "Bottle of 60 capsules"],
      ["Ginseng Capsules", 590, "Bottle of 30 capsules"],
      ["Selenium Tablets", 280, "Bottle of 30 tablets"],
      ["Energy Glucose Tablets", 60, "Pack of 20"]
    ])
  },

  "first-aid": {
    title: "First Aid",
    icon: "🩹",
    color: "#e8f4e3",
    products: make([
      ["Adhesive Bandages", 45, "Pack of 20"],
      ["Waterproof Bandages", 70, "Pack of 20"],
      ["Fabric Bandages", 65, "Pack of 20"],
      ["Knuckle Bandages", 55, "Pack of 10"],
      ["Large Adhesive Bandages", 60, "Pack of 10"],
      ["Antiseptic Liquid", 95, "100 ml bottle"],
      ["Antiseptic Wipes", 80, "Pack of 20"],
      ["Antiseptic Cream", 70, "20 g tube"],
      ["Antiseptic Spray", 150, "100 ml bottle"],
      ["Iodine Antiseptic Ointment", 85, "20 g tube"],
      ["Cotton Roll", 50, "100 g pack"],
      ["Cotton Balls", 40, "Pack of 100"],
      ["Gauze Roll", 35, "5 cm roll"],
      ["Sterile Gauze Pads", 60, "Pack of 10"],
      ["Large Sterile Gauze Pads", 90, "Pack of 10"],
      ["Crepe Bandage 4 inch", 55, "Roll"],
      ["Elastic Bandage", 80, "Roll"],
      ["Triangular Bandage", 60, "Cotton"],
      ["Medical Tape", 45, "Roll"],
      ["Paper Tape", 40, "Roll"],
      ["Waterproof Tape", 65, "Roll"],
      ["Wound Dressing", 95, "Pack of 5"],
      ["Burn Dressing", 120, "Pack of 3"],
      ["Burn Relief Gel", 105, "25 g tube"],
      ["Hydrogel Dressing", 180, "Pack of 3"],
      ["Blister Plasters", 150, "Pack of 6"],
      ["Wound Closure Strips", 130, "Pack of 10"],
      ["Sterile Eye Pads", 75, "Pack of 5"],
      ["Eye Wash Solution", 110, "100 ml bottle"],
      ["Instant Cold Pack", 85, "Single use"],
      ["Instant Hot Pack", 85, "Single use"],
      ["Reusable Gel Pack", 249, "Hot and cold"],
      ["Basic First Aid Kit", 450, "Home kit"],
      ["Travel First Aid Kit", 350, "Compact"],
      ["Car First Aid Kit", 599, "Vehicle kit"],
      ["Office First Aid Kit", 1499, "Large kit"],
      ["Emergency Blanket", 99, "Foil"],
      ["Tweezers", 60, "Stainless steel"],
      ["Bandage Scissors", 120, "Stainless steel"],
      ["Safety Pins", 25, "Pack of 12"],
      ["Disposable Gloves", 120, "Pack of 20"],
      ["3-Ply Face Masks", 99, "Pack of 25"],
      ["CPR Face Shield", 99, "Keychain pouch"],
      ["Aluminium Splint", 199, "Foldable"],
      ["Finger Splint", 129, "Adjustable"],
      ["Arm Sling", 149, "Adjustable"],
      ["Tourniquet", 149, "Elastic"],
      ["Sting Relief Wipes", 90, "Pack of 10"],
      ["Insect Bite Relief Pen", 120, "Single"],
      ["Mosquito Repellent Cream", 85, "50 g tube"],
      ["Sunburn Relief Gel", 140, "100 g tube"],
      ["Antiseptic Soap", 55, "100 g bar"],
      ["Saline Wound Wash", 160, "100 ml bottle"],
      ["Sterile Saline Ampoules", 90, "Pack of 10"],
      ["Hydrogen Peroxide Solution", 45, "100 ml bottle"],
      ["Surgical Spirit", 60, "100 ml bottle"],
      ["Rubbing Alcohol", 90, "200 ml bottle"],
      ["Cotton Buds", 45, "Pack of 100"],
      ["Biohazard Disposal Bags", 80, "Pack of 10"],
      ["Pill Box", 79, "Pocket size"],
      ["Emergency Whistle", 49, "Plastic"],
      ["Mini Flashlight", 149, "Battery type"],
      ["Instant Glucose Gel", 110, "Single sachet"],
      ["ORS Sachets", 100, "Pack of 5"],
      ["Pain Relief Patches", 140, "Pack of 5"],
      ["Cooling Spray", 210, "150 ml can"],
      ["Adhesive Remover Wipes", 95, "Pack of 10"],
      ["Wound Cleansing Spray", 175, "100 ml bottle"],
      ["Splinter Remover Kit", 99, "Single kit"],
      ["Medical ID Wristband", 99, "Adjustable"]
    ])
  }
};

function CategoryProducts() {
  const { category } = useParams();
  const [search, setSearch] = useState("");

  const data = categoryData[category];

  if (!data) {
    return (
      <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
        <Link to="/" style={{ color: "#147d58" }}>← Back to Home</Link>
        <h1 style={{ color: "#147d58" }}>Category not found</h1>
      </div>
    );
  }

  const visibleProducts = data.products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 6%",
        background: "#f3f9f5",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <Link
        to="/"
        style={{ color: "#147d58", textDecoration: "none", fontWeight: "bold" }}
      >
        ← Back to Home
      </Link>

      <h1 style={{ color: "#147d58", margin: "24px 0 6px" }}>
        {data.icon} {data.title}
      </h1>
      <p style={{ color: "#555", marginTop: 0 }}>
        Showing {visibleProducts.length} of {data.products.length} products
      </p>

      <input
        type="search"
        placeholder={`Search in ${data.title}...`}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "12px 16px",
          margin: "10px 0 28px",
          borderRadius: "10px",
          border: "1px solid #cfe3d8",
          fontSize: "16px"
        }}
      />

      {visibleProducts.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "24px"
          }}
        >
          {visibleProducts.map((product, index) => (
            <div
              key={product.name + index}
              style={{
                background: "#fff",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid #e3efe8",
                boxShadow: "0 4px 14px rgba(20, 125, 88, 0.06)"
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "130px",
                  borderRadius: "14px",
                  background: data.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "56px",
                  marginBottom: "16px",
                  overflow: "hidden"
                }}
              >
                {productImages[product.name] ? (
                  <img
                    src={productImages[product.name]}
                    alt={product.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  getIcon(product.name, data.icon)
                )}
              </div>

              <h3 style={{ margin: "0 0 6px", color: "#14352a" }}>
                {product.name}
              </h3>
              <p style={{ margin: "0 0 14px", color: "#666", fontSize: "14px" }}>
                {product.detail}
              </p>
              <strong style={{ color: "#147d58", fontSize: "20px" }}>
                ₹{product.price}
              </strong>
            </div>
          ))}
        </div>
      ) : (
        <p>No matching products found.</p>
      )}
    </div>
  );
}

export default CategoryProducts;