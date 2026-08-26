import { Product } from "../types";

export const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAaSK8CgZWQLSg6UlNc1uQJ-4U3qX14q0bj4LEx6PD545Z-65WBvYEYe6NXqygMjZTpQwi4mVa_vWRrHpL5zxb4i1JGkwQp2K4DNyVvnWs9wwuYqrF8i2Z9Lun8tICWxGv0EdYUsGBoO5XviuI4PGULPqr6whEM-iZ2u6bkkkHi_n6j9UrlNn17OCLghSK3bpljkfy72Zm3BfzFVW46pdMqUnGCMsAXotFEmbNwOI6sK-UwSWC4qzrT6w";

export const FOUNDER_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA_M3KvnryTu3Ac1NxNFF2A2K8PKa2OpVU3F4A1DbNRRu8nDm9_7zvSjFJFaCmorVwj-Rla6771LLz3XWZ7W16E0xAp9SOoFitccbEnzDEZs69e1sY5UjeNvtsU301loyD46OJeJy-6nwwxA6H6huePYt1eHwrscbhuS-Srhf9-o9A_Y_Zdxkc0JbNBN5JehqTmZCk35I5LsB66OHg3EVk-89jEPcCd1SVhab_Ae8BoBr0-DNz2hh9cMA";

export const CTA_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAopRJsihuwg8kPLFd6uteDEtzLTB5JJdJnl5LZqa3zbrBEZe8Jb1fw8DntSJh5mtRBersy4-EBWFm_h8yXTyR0TvLy7qwop44Rzb39zp-vF_jbVtJ5QwUy6L99SCD3MJdCtNEI5bvJx1BABd8B-i6BHTcwOChsh0f5jZrMur1Wk_h8Vs0rEPqdf9bf8U5cX8bMbOCBBvRg_WPbA_03AXIshXlvAFrs8kkhhWBP6XYWzp4SBNPbKq3jXA";

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "jaket-invo",
    name: "Jaket Invo",
    subtitle: "Street Grunge",
    category: "Outerwear",
    tag: "erase",
    price: 485000,
    originalPrice: 620000,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPVca37SLES-EDvo23BIl4sm9cYZMT4yEmVqP7NtOHClnhgLDQXMzFrmEEON5LA4-kWOQe86zHNg3K4o--Rru3Vwul0yrhRtDQdpaquowsj2J3-T4qrcBgt_TLD0HlyO1TvsQxBfvKF_LisZJahjlYzQtUOQXLiCr29spow2pUnGoFaPt5JEvi2j-JTDdXDbKRTs56y_thbzgbwZ21AgNpwPUuSNFYQkmPY_ID76tbXk4MAqoLOahUJA",
    badgeBg: "bg-white",
    badgeTextColor: "text-black",
    description:
      "A heavyweight canvas shell cut with unapologetic volume. Hand-distressed surfaces, reinforced hardware, and a structured drape give it the presence of an archive find with the reliability of a daily uniform.",
    condition: "9.8 / 10 Pristine Vault",
    sizes: ["M", "L", "XL"],
    specs: [
      "100% 480gsm Heavy Canvas",
      "Distressed acid-wash finish",
      "Custom YKK double zipper",
      "Subtle embroidery on sleeve",
    ],
    inStock: true,
  },
  {
    id: "blekmetal-style",
    name: "Blekmetal Style",
    subtitle: "Techwear Minimal",
    category: "Outerwear",
    tag: "vitus",
    price: 540000,
    originalPrice: 680000,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD5uPiCtTRsCxIyYZCt-Ctf5JQ4AIwIFfhSkVaBE4YXO3FCztFmYI35DTGMiWlGDGma9as3VgW2w95lxNnLG8Gb5u_LUsYt66gNMySFeC0jg5me425XUQ3OlmVNhaYBZCcPVZUmFkb3Ny4fd80E6eM_g3QHUWo1MOKCARnda6maL48ynhxmGUQkXADvya2eIzeFR4xgujKMJ0ObDm6NaIGfaGwGoC0EudWRlvMSQBooXs4MtSSyxRBk4g",
    badgeBg: "bg-black",
    badgeTextColor: "text-[#FFDE00]",
    description:
      "A weather-ready windrunner for moving through heat, rain, and late-night streets. Ergonomic cutlines keep the silhouette sharp; concealed storage and the integrated high collar keep everything else quiet.",
    condition: "Deadstock Archive Condition",
    sizes: ["S", "M", "L", "XL"],
    specs: [
      "Waterproof Cordura ripstop",
      "Modular chin-guard mask",
      "Reflective micro-branding",
      "Hidden magnetic stash pockets",
    ],
    inStock: true,
  },
  {
    id: "cewe-mamba",
    name: "Cewe Mamba",
    subtitle: "90s Thrift",
    category: "Tops",
    tag: "vamos",
    price: 365000,
    originalPrice: 450000,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCOaA-OKH6hV34fU1XlQR_AB0WodOFMzlDy6myCIPdhvma9PViFK6KLM6M9pCUMs2YEFaGiJRShln4Nkx79To3d05g3S2x45iV3mswOTYYlQ-Ei-PnzX0seSmK1j3D6zNqULC-B88VIehWq_u4nRnl5SoUnz-XvUERJP82Ft3md2lPsCkm9yAM1hnjpp3cDiB_XyavAEu3oj7ZO-9tm9hwXeknoph7zON_qJodlbYQMgPz9FVRFFyoLWA",
    badgeBg: "bg-white",
    badgeTextColor: "text-black",
    description:
      "A cropped denim overshirt with the weight and fade of a piece already lived in. Hand-worked abrasion, silver eyelets, and chain embroidery turn an easy layer into the centre of the look.",
    condition: "9.5 / 10 Curated Vintage",
    sizes: ["S", "M", "L"],
    specs: [
      "14oz Japanese Selvedge Denim",
      "Hand-sanded wash",
      "Custom embossed buttons",
      "Boxy cropped silhouette",
    ],
    inStock: true,
  },
  {
    id: "cogan-ireng",
    name: "Cogan Ireng",
    subtitle: "Y2K Aesthetic",
    category: "Long Sleeve",
    tag: "plumoso",
    price: 395000,
    originalPrice: 510000,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCtOMqKYgT8Syqp3R4VIu5X7rN5QtD4pMvIorteyhP_SY500dtr22PmQrxotNcj12bYHLYl2RMMtuGQisPi_ODDjh_gIL-8tcign0hPQQYklFOw6xrzXAs9JOcqVGLCJsOJeLZaRp9Kb2BOKYBGux0Qpj8U-mxCUwCo2MT1lGQbd6pYUCaaSIvjt3WYnq7sNpm_zpgVGo-ysE3r7-CzemThjV62wnBGIg2GlFFFgoFIo4nlknmJdbN95w",
    badgeBg: "bg-white",
    badgeTextColor: "text-black",
    description:
      "A dense jersey layer pulled from the cyber-goth frequency: high-contrast typography, relaxed raglan sleeves, and raw hems that sharpen with wear rather than soften into the background.",
    condition: "10 / 10 Brand New Drop",
    sizes: ["M", "L", "XL", "XXL"],
    specs: [
      "320gsm Heavyweight Combed Cotton",
      "Plastisol screenprint finish",
      "Drop-shoulder relaxed cut",
      "Contrast flatlock stitching",
    ],
    inStock: true,
  },
];

export const INITIAL_CART_ITEMS: {
  product: Product;
  size: string;
  quantity: number;
}[] = [
  {
    product: FEATURED_PRODUCTS[0],
    size: "L",
    quantity: 1,
  },
  {
    product: FEATURED_PRODUCTS[1],
    size: "M",
    quantity: 1,
  },
  {
    product: FEATURED_PRODUCTS[2],
    size: "S",
    quantity: 1,
  },
];
