import Image from "next/image";
import Link from "next/link";

const previews = [
  { title: "Dashboard", href: "/demo", image: "/dashboard-images/Meal-Dash.png" },
  { title: "Recipe", href: "/demo/meals/roasted-sweet-potato-bowl", image: "/dashboard-images/Health-benefits.png" },
  { title: "Grocery list", href: "/demo/grocery-list", image: "/dashboard-images/Grocery-list.png" },
];

export function DashboardPreview() {
  return (
    <section className="w-full space-y-4 px-4 pb-4 sm:px-7">
      <h2 className="font-plus-jakarta text-xl font-bold">Inside MealGenius</h2>
      <ul className="grid gap-3 sm:grid-cols-3">
        {previews.map(({ title, href, image }) => (
          <li key={href}>
            <Link href={href} className="block overflow-hidden rounded-2xl border border-black hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              <Image src={image} alt="" width={600} height={400} sizes="(max-width: 640px) 100vw, 240px" className="aspect-[3/2] w-full bg-[#FFF6F1] object-cover object-top" />
              <span className="block border-t border-black px-3 py-2 text-sm font-bold">{title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
