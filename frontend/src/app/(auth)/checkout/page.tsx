import StripeBuyButton from "~/components/auth/StripeBuyButton";
import { redirect } from "next/navigation";
import { FC } from "react";
import StyledBgContainer from "~/components/ui/Style-bg-container";

type SetupEmailProps = {
  searchParams: {
    e: string;
    t: string;
  };
};


const BuyPage: FC<SetupEmailProps> = ({ searchParams }) => {
  return (
    <main className="flex h-full flex-col items-center mt-2 justify-between gap-3">
      <div className="flex flex-col items-center justify-between gap-3">
      <div className="flex flex-col items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-center">Your Journey to Healthy Eating Starts Here</h1>
        <span className="text-base text-center">One-time purchase, lifetime of healthy, delicious meals.</span>
      </div>
      <div className="flex flex-col items-center">
        <StripeBuyButton
          buttonId={process.env.NEXT_PUBLIC_STRIPE_BUY_BUTTON_ID}
          publishableKey={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}
          email={searchParams.e}
          clientReferenceId={searchParams.t}
        />
      </div>
      </div>
      <div className="font-plus-jakarta text-base md:text-lg rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center mx-3  md:mx-6 items-center">
      {/* <h1 className="text-xl font-semibold text-center mb-4">Unlock Your MealGenius Experience!</h1> */}
      <ul className="list-disc space-y-2 mb-4 pl-5 text-base">
        <li><strong>🥗 Personalized Meal Recipes with Health Benefits:</strong> Each meal is crafted to meet your health goals and satisfy your taste buds.</li>
        <li><strong>📋 Efficient Grocery Shopping:</strong> Organizes your shopping experience with a ready-made grocery list, sorted to simplify your trip to the store.</li>
        <li><strong>📘 Nutrition Guides:</strong> Empower your eating with deep insights into nutrients.</li>
        <li>
          <strong>🎯 Daily Nutritional and Hydration Targets :</strong>
          Track your intake of calories, proteins, fats, carbs, and monitor your daily water consumption to stay optimally hydrated 💧
        </li>
        <li>🛡️ You are <strong>protected</strong> with a 100% money-back guarantee.</li>
      </ul>
        <p>If you <strong>need help</strong> or want to share your feedback,<strong>please contact us</strong>:</p>
        <a href="" className="text-blue-500 underline"><strong>support@example.invalid</strong></a>
      </div>
      <div className="text-xs italic">
        <p>MealGenius, by Adhdoers.</p>
      </div>
    </main>
  );
};


export default BuyPage;
