import { Icons } from "~/components/ui/icons";

interface TestimonialProps {
  name: string;
  location: string;
  preferences: string;
  tags: string[];
  title: string;
  description: string;
  isVerified?: boolean;
}

const Testimonial = ({
  name,
  location,
  preferences,
  tags,
  title,
  description,
  isVerified = true
}: TestimonialProps) => (
  <div className="bg-white rounded-xl p-6">
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-semibold text-[#1D283B]">{name} from {location}</h3>
        <p className="text-[#1D283B]/70">{preferences}</p>
        <div className="flex gap-2 mt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#F8FAFC] px-3 py-1 rounded-full text-sm text-[#1D283B]/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-xl font-bold text-[#1D283B]">{title}</h4>
        <p className="text-[#1D283B]/70 mt-2">{description}</p>
      </div>
      {isVerified && (
        <div className="flex items-center gap-2 text-[#1D283B]/70">
          <Icons.check className="w-4 h-4" />
          <span className="text-sm">Verified Customer</span>
        </div>
      )}
    </div>
  </div>
);

const testimonials = [
  {
    name: "Sarah K.",
    location: "Texas, USA",
    preferences: "Busy mom of two",
    tags: ["Time Saver", "Easy Shopping"],
    title: "Makes Shopping So Much Easier",
    description: "Finally found something that actually works! Was tired of jumping between recipe apps and making grocery lists. This makes shopping so much easier - everything is organized by store section and I love that it shows the health benefits of ingredients."
  },
  {
    name: "Mark D.",
    location: "Toronto, Canada",
    preferences: "New to cooking",
    tags: ["Beginner Cook", "Money Saver"],
    title: "Actually Doable Recipes",
    description: "Was skeptical at first but this really helped me start cooking at home more. The recipes are actually doable and don't require weird ingredients. My grocery bills are lower now since I'm not buying random stuff I don't need."
  },
  {
    name: "Emma R.",
    location: "New York, USA",
    preferences: "Health conscious",
    tags: ["Learning Nutrition", "Simple Recipes"],
    title: "Not Overwhelming Like Other Apps",
    description: "The nutrition guides are super helpful and not overwhelming like other apps. I've learned a lot about what I'm eating without feeling like I need a degree in nutrition. Recipes are tasty too!"
  },
  {
    name: "James L.",
    location: "Chicago, USA",
    preferences: "Weekend meal prepper",
    tags: ["Meal Prep", "Practical"],
    title: "Perfect for Meal Prep",
    description: "Great for meal prep. I batch cook on Sundays and these recipes actually taste good reheated. The shopping lists make prep days way less stressful. Worth the money just for that."
  }
];

export function TestimonialSection() {
  return (
    <div className="flex flex-col items-center text-center md:px-3">
        <div className="w-full py-6 mt-8">
          <div className="flex items-center justify-center gap-2 text-[#1D283B]">
            <span className="text-4xl font-bold">4.6</span>
            <div className="flex">
              {Array(5).fill(null).map((_, i) => (
                <Icons.star key={i} className="w-6 h-6 text-blue-400" />
              ))}
            </div>
          </div>
          <p className="text-center text-[#1D283B]/70 mt-2">
            Trusted by 1000+ of happy customers
          </p>
        </div>

      <div className="w-full max-w-4xl space-y-6 bg-[#fff6f1] rounded-2xl p-3 md:p-6">
        {testimonials.map((testimonial) => (
          <Testimonial key={testimonial.name} {...testimonial} />
        ))}


      </div>
    </div>
  );
}