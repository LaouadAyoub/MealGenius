import StripeBuyButton from "~/components/auth/StripeBuyButton";
import { Icons } from "~/components/ui/icons";
import { FAQ } from "~/components/ui/faq";
import Testimonials from "../testimonials/page";

interface CheckoutNewProps {
  searchParams: {
    e: string;
    t: string;
  };
}

export default function CheckoutNew({ searchParams }: CheckoutNewProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-3">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-[#1D283B] mb-2">Your Healthy Kitchen Guide</h1>
        <p className="text-gray-600">One-time purchase, lifetime of healthy, delicious meals</p>
      </div>

      {/* Products List - Updated structure */}
      <div className="space-y-6 w-full max-w-xl mx-auto">
        {/* Meal Recipes Card */}
        <div className="p-6 rounded-xl border-2 border-gray-200 shadow-sm hover:border-gray-300 transition-colors">
          <div className="flex justify-between items-start">
            <div className="flex gap-4">
              <div className="w-8 h-8">
                <Icons.mealsCheckout className="w-8 h-8 text-[#1D283B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1D283B] text-lg">Personalized Recipe Collection</h3>
                <ul className="mt-2 space-y-1 text-gray-600 list-disc pl-4">
                  <li>30 healthy recipes (8 breakfast, 8 lunch, 8 dinner, 6 desserts/snacks)</li>
                  <li>Step-by-step instructions</li>
                  <li>Full nutritional information</li>
                  <li>Health benefits</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Shopping List Card */}
        <div className="p-6 rounded-xl border-2 border-gray-200 shadow-sm hover:border-gray-300 transition-colors">
          <div className="flex justify-between items-start">
            <div className="flex gap-4">
              <div className="w-8 h-8">
                <Icons.groceryListCheckout className="w-8 h-8 text-[#1D283B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1D283B] text-lg">Personalized Shopping List</h3>
                <ul className="mt-2 space-y-1 text-gray-600 list-disc pl-4">
                  <li>Organized by store sections for efficient shopping</li>
                  <li>Nutritional info for every ingredient</li>
                  <li>Use on phone or print</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Nutrition Guides Card */}
        <div className="p-6 rounded-xl border-2 border-gray-200 shadow-sm hover:border-gray-300 transition-colors">
          <div className="flex justify-between items-start">
            <div className="flex gap-4">
              <div className="w-8 h-8">
                <Icons.book className="w-8 h-8 text-[#1D283B]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1D283B] text-lg">Expert Nutrition Package</h3>
                <ul className="mt-2 space-y-1 text-gray-600 list-disc pl-4">
                  <li>Comprehensive guides for better nutrition understanding</li>
                  <li>Daily Nutritional and Hydration Targets</li>
                  <li>Health optimization tips</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="mt-8 bg-[#FFF8F6] rounded-lg p-6">
        <h2 className="text-xl font-semibold text-[#1D283B] mb-4">Order Summary</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold text-[#1D283B]">$99.98</span>
          </div>
          <div className="flex justify-between text-green-600">
            <span></span>
            <span className="flex items-center">
              <Icons.Voltage className="w-6 h-6" />
              70% Discount
            </span>
          </div>
          <div className="flex justify-between pt-3 border-t border-gray-200">
            <span className="font-semibold text-[#1D283B]">Total</span>
            <div>
              <span className="font-semibold text-gray-400 line-through mr-2">$99.98</span>
              <span className="font-semibold text-green-600">$29.99</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stripe Button */}
      <div className="mt-6 flex justify-center">
        <StripeBuyButton
          buttonId={process.env.NEXT_PUBLIC_STRIPE_BUY_BUTTON_ID}
          publishableKey={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}
          email={searchParams.e}
          clientReferenceId={searchParams.t}
        />
      </div>

      {/* Add this after your "Head to checkout" button */}
      <div className="w-full max-w-xl mx-auto mt-6">
        <div className="font-plus-jakarta text-base rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-4 text-center">
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2">
              <Icons.shield className="w-5 h-5 text-[#1D283B]" />
              <p className="font-medium">
                You are <span className="font-semibold">protected</span> with a 100% money-back guarantee.
              </p>
            </div>

            <div className="pt-2">
              <p>If you <span className="font-medium">need help</span> or want to share your feedback, <span className="font-medium">please contact us</span>:</p>
              <a
                href=""
                className="inline-block mt-1 text-blue-600 font-medium hover:text-blue-700 transition-colors"
              >
                support@example.invalid
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <FAQ />
      <Testimonials/>
    </div>
  );
}