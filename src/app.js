//Product home
export const products = [
    {
        id: 1,
        name: "Smartheart Cream Dog Treats 4x15g",
        price: "28000",
        image: "https://sf-static.upanhlaylink.com/img/image_202511073cbcd9f9a9cfdd0e2e16b6a91edf72da.jpg"
    },
    {
        id: 2,
        name: "Combo of 100 Me-o regular soup bars for cats",
        price: "88000",
        image: "https://sf-static.upanhlaylink.com/img/image_20251107feeecdc7dcd6c45764dc3d60bd34caf1.jpg"
    },
    {
        id: 3,
        name: "Smart training ball sized toy for dogs",
        price: "45000",
        image: "https://sf-static.upanhlaylink.com/img/image_20251107ec0cfb627fbb43e64e1425bc30d2e551.jpg"
    },
    {
        id: 4,
        name: "DOGGYMAN nutritious pate for dogs 70g pack",
        price: "68000",
        image: "https://sf-static.upanhlaylink.com/img/image_20251107e26e8d56548c448bc15d33c415169b07.jpg"
    },
    {
        id: 5,
        name: "CATIDEA Cat Food 100G Freeze-dried Fresh Meat",
        price: "80000",
        image: "https://sf-static.upanhlaylink.com/img/image_20251107aa46e3c9014ba319961be63f9ca7d83e.jpg"
    },
    {
        id: 6,
        name: "Our Dog Australian Dog Shampoo 1000ml bottle",
        price: "$21",
        image: "https://sf-static.upanhlaylink.com/img/image_20251107bbc6e3b8c5276f6fdb42c1d9a417c9fb.jpg"
    },
    {
        id: 7,
        name: "Honey Care Deluxe Jasmine Pet Litter Pad",
        price: "$18",
        image: "https://sf-static.upanhlaylink.com/img/image_202511075111aa33b73ad5137e61150d67d784c5.jpg"
    },
    {
        id: 8,
        name: "Smartheart Adult Dog Food with Lamb and Rice Flavor",
        price: "$29",
        image: "https://sf-static.upanhlaylink.com/img/image_2025110773978ef842664069ed26a363a6a045d5.jpg"
    },
]
//Back To Top
export function initBackToTop(buttonId) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 200 ? "block" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}