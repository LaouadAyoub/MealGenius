import Image from "next/image";

const dashboardImages = [
  {
    src: "/dashboard-images/Grocery-list.png",
    alt: "Nutrition tracking interface",
    width: 600,
    height: 400,
  },
  {
    src: "/dashboard-images/Meal-Dash.png",
    alt: "Nutrition tracking interface",
    width: 600,
    height: 400,
  },
  {
    src: "/dashboard-images/Meals-list.png",
    alt: "Nutrition tracking interface",
    width: 600,
    height: 400,
  },
  {
    src: "/dashboard-images/Guides-preview.png",
    alt: "Personalized meal planning dashboard",
    width: 600,
    height: 400,
  },
  {
    src: "/dashboard-images/Health-benefits.png",
    alt: "Nutrition tracking interface",
    width: 600,
    height: 400,
  },
  {
    src: "/dashboard-images/Vitamins-preview.png",
    alt: "Nutrition tracking interface",
    width: 600,
    height: 400,
  },
  {
    src: "/dashboard-images/Tracks.png",
    alt: "Nutrition tracking interface",
    width: 600,
    height: 400,
  },


];

export function DashboardPreview() {
  return (
    <section className="w-full max-w-7xl px-4 py-3">
      <h2 className="text-center text-2xl font-bold mb-8">
        Check MealsGenius from inside
      </h2>
      <div className="grid grid-cols-2 gap-6 items-center">
        {dashboardImages.map((image) => (
          <div
            key={image.src}
            className="relative overflow-hidden rounded-2xl shadow-lg transition-transform hover:scale-[1.02]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="w-full h-auto object-cover"
              quality={95}
            />
          </div>
        ))}
      </div>
    </section>
  );
}