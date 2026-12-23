"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { FC, useCallback, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "~/lib/utils";
import { getCookie } from "~/lib/utils";
import {
  dinnerPreferencesSchema,
  lunchPreferencesSchema,
  breakfastPreferencesSchema,
  snackPreferencesSchema,
  goalsSchema,
  appliancePreferencesSchema,
  budgetSchema,
  cuisinePreferencesSchema,
  favoriteDishesSchema,
  idealCookingTimeSchema,
  mustHaveIngredientsSchema,
  servingPreferenceSchema,
  unlikedIngredientsSchema,
  measuringUnitSchema,
  emailSchema,
  favoriteTastesSchema,
} from "~/lib/validation/multistep-schemas";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Icons } from "../ui/icons";
import { Label } from "../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Tag, TagInput } from "../ui/tag-input";
import { Textarea } from "../ui/textarea";
import { useOnboardingContext } from "./onboarding-provider";
import { useRouter } from "next/navigation";
import { Illustrations } from "../ui/illustrations";
import { icons } from "lucide-react";
import StyledBgContainer from "../ui/Style-bg-container";
import { useToast } from '~/components/ui/use-toast';
import { useRegister } from '~/hooks/auth/useRegister';
import { Input } from "~/components/ui/input";
import { RegisterResponse, UserStatus } from "~/services/auth/type";
import axios from "axios";
import Image from 'next/image';




export const SnackPreferences = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof snackPreferencesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof snackPreferencesSchema>>({
    resolver: zodResolver(snackPreferencesSchema),
    defaultValues: {
      snackPreferences: formData.snackPreferences ?? [],
    },
  });

  const snackOptions = [
    {
      name: "Energy Bites",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-QHbe9QG88dSBD9uuVGuFhuEG.png",
      alt: "Oatmeal energy balls with peanut butter, honey, and dark chocolate chips"
    },
    {
      name: "Smoothies & Shakes",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-AbRCQpPSrIldSHvxiy5ezzAc.png",
      alt: "Banana-spinach smoothie with almond milk and honey"
    },
    {
      name: "Yogurt Parfaits & Dips",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-9hq4e1gbhOLjYct3c4sSEO9I.png",
      alt: "Greek yogurt topped with granola, fresh berries, and honey"
    },
    {
      name: "Fresh Fruit & Nut Butter",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-sgBEi092mw95p1mLTKf5yrYn.png",
      alt: "Apple slices with almond butter and cinnamon"
    },
    {
      name: "Trail Mixes & Roasted Nuts",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-TzlExbItWxzDJEJoaDlOAap6.png",
      alt: "Homemade trail mix with roasted nuts, dried cranberries, and dark chocolate"
    },
    {
      name: "Healthy Baked Treats",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-CBFUd1VJ4pCIUz1gnBVjjYMC.png",
      alt: "Banana oatmeal muffins made with whole wheat flour"
    },
    {
      name: "Veggie Dips & Spreads",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-DLN1Z7G9hT54NfYjQJESfULx.png",
      alt: "Hummus served with fresh vegetables and crackers"
    },
    {
      name: "Frozen Yogurt Treats",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-0N2vzKkVU8ATKdxQShulhrvT.png",
      alt: "Frozen yogurt bark with berries and granola"
    },
    {
      name: "No-Bake Desserts",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-XeD6yGwkzlOoKtCjhz1QPItB.png",
      alt: "No-bake cheesecake cups with graham cracker crust"
    },
    {
      name: "Popcorn Creations",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-qkc7gzrGi1v0akcQhSPrU93C.png",
      alt: "Air-popped popcorn with dark chocolate and sea salt"
    }
  ];

  const isChecked = useCallback(
    (preference: string) => {
      return watch("snackPreferences")?.includes(preference);
    },
    [watch],
  );

  return (
    <div className="min-h-screen flex flex-col">
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">
              Pick your favorite snacks & desserts
          </h1>
          <p className="mt-2 text-gray-600">
           We&apos;ll keep you satisfied between meals with these healthy snacks and sweet treats.          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Choose your favorite snack and dessert options and we&apos;ll provide nutritious and satisfying recipes for any time of day!          </PopoverContent>
        </Popover>
      </div>

      <div className="my-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {snackOptions.map(({ name, image, alt }) => (
          <React.Fragment key={name}>
            <Label
              htmlFor={name}
              className={cn(
                isChecked(name)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex flex-col rounded-xl border-black overflow-hidden cursor-pointer hover:shadow-lg transition-all"
              )}
            >
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw,
                         (max-width: 1024px) 50vw,
                         33vw"
                  className="object-cover"
                  priority={snackOptions.indexOf({ name, image, alt }) < 6}
                />
              </div>
              <div className="flex justify-between items-center p-4">
                <span className="font-bold">{name}</span>
                <Checkbox
                  checked={isChecked(name)}
                  id={name}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setValue("snackPreferences", [
                        ...watch("snackPreferences"),
                        name,
                      ]);
                    } else {
                      setValue(
                        "snackPreferences",
                        watch("snackPreferences").filter(
                          (pref) => pref !== name,
                        ),
                      );
                    }
                  }}
                />
              </div>
            </Label>
          </React.Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
    </div>

  );
};

export const DinnerPreferences = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof dinnerPreferencesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof dinnerPreferencesSchema>>({
    resolver: zodResolver(dinnerPreferencesSchema),
    defaultValues: {
      dinnerPreferences: formData.dinnerPreferences ?? [],
    },
  });

  const dinnerOptions = [
    {
      name: "Pasta and Noodles",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-cqu33y6Oe9zPWIdqAAfR1T8F.png",
      alt: "Spaghetti with marinara sauce, fresh garlic, and torn basil leaves"
    },
    {
      name: "One-Pot Meals",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-g1pcVfGaZqsTqqk1q2mz30mr.png",
      alt: "Colorful chicken and vegetable stir-fry with soy-ginger sauce over rice"
    },
    {
      name: "Rice & Grain Bowls",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-S982Zf1iOGeWdVLDW40f9ZWJ.png",
      alt: "Nourishing brown rice bowl with roasted vegetables and grilled chicken"
    },
    {
      name: "Soups & Stews",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-PyrqYvo0LNLxhSkG9nWjMtAf.png",
      alt: "Hearty lentil and vegetable soup with fresh parsley and crusty bread"
    },
    {
      name: "Dinner Salads",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-0h3YVJMJWI3sTcH6Ps28T1bi.png",
      alt: "Crisp grilled chicken Caesar salad with croutons and Parmesan"
    },
    {
      name: "Tacos & Wraps",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-C1ylwMftqEKSJ9X0El4sYDx8.png",
      alt: "Soft corn tacos with seasoned black beans, avocado, and fresh salsa"
    },
    {
      name: "Sheet Pan Dinners",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-lEdDwg1R3jZdFviYS0Msbbq4.png",
      alt: "Sheet pan herb-roasted salmon with sweet potatoes and asparagus"
    },
    {
      name: "Vegetarian & Plant-Based",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-UBxH1aS6eWsGK5tkQv7qzcdM.png",
      alt: "Aromatic chickpea curry in coconut milk sauce with jasmine rice"
    },
    {
      name: "Grilled & BBQ",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-AojFEqeVbdWUiFg78NjSFx6C.png",
      alt: "Grilled chicken skewers with vegetables and herb-seasoned couscous"
    },
    {
      name: "Comfort Foods",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-bfIJV6IXFebOHPEq8qoCH6jp.png",
      alt: "Classic turkey meatloaf with mashed potatoes and green beans"
    }
  ];

  const isChecked = useCallback(
    (preference: string) => {
      return watch("dinnerPreferences")?.includes(preference);
    },
    [watch],
  );

  return (
    <div className="min-h-screen flex flex-col">
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            What&apos;s for dinner?
          </h1>
          <p className="mt-2 text-gray-600">
            Choose your favorite dinner options and we&apos;ll create delicious, easy-to-follow recipes.
          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Select the dinner styles you enjoy most and we&apos;ll customize your evening meal suggestions!
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {dinnerOptions.map(({ name, image, alt }) => (
          <React.Fragment key={name}>
            <Label
              htmlFor={name}
              className={cn(
                isChecked(name)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex flex-col rounded-xl border-black overflow-hidden cursor-pointer hover:shadow-lg transition-all"
              )}
            >
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw,
                         (max-width: 1024px) 50vw,
                         33vw"
                  className="object-cover"
                  priority={dinnerOptions.indexOf({ name, image, alt }) < 6}
                />
              </div>
              <div className="flex justify-between items-center p-4">
                <span className="font-bold">{name}</span>
                <Checkbox
                  checked={isChecked(name)}
                  id={name}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setValue("dinnerPreferences", [
                        ...watch("dinnerPreferences"),
                        name,
                      ]);
                    } else {
                      setValue(
                        "dinnerPreferences",
                        watch("dinnerPreferences").filter(
                          (pref) => pref !== name,
                        ),
                      );
                    }
                  }}
                />
              </div>
            </Label>
          </React.Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
    </div>

  );
};


export const LunchPreferences = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof lunchPreferencesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof lunchPreferencesSchema>>({
    resolver: zodResolver(lunchPreferencesSchema),
    defaultValues: {
      lunchPreferences: formData.lunchPreferences ?? [],
    },
  });

  const lunchOptions = [
    {
      name: "Classic Sandwiches",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-IqBHslwv9Ku5iaj9GBjXGkDJ.png",
      alt: "Turkey and avocado sandwich on whole-grain bread with lettuce and tomato"
    },
    {
      name: "Fresh Salads",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-4782lqhjcmRkjFxP9fCjhIjQ.png",
      alt: "Grilled chicken Caesar salad with homemade croutons and shaved Parmesan"
    },
    {
      name: "Comforting Soups",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-gMI2P6iC7taQiIFRpRwE15Zg.png",
      alt: "Creamy tomato basil soup served with crusty whole grain bread"
    },
    {
      name: "Healthy Wraps",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-yrZFqU5dCbanbEBcHkSpdFnr.png",
      alt: "Spinach tortilla wrap with hummus, grilled Mediterranean vegetables, and crumbled feta cheese"
    },
    {
      name: "Grain & Buddha Bowls",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-q14x7LQiIOVT7IyTRvsUEtoN.png",
      alt: "Colorful Buddha bowl with quinoa, roasted sweet potatoes, crispy chickpeas, and lemon tahini dressing"
    },
    {
      name: "Pasta Dishes",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-cQicg0YmIg0WkCSanfOCpAip.png",
      alt: "Fresh penne pasta with homemade marinara sauce, Italian meatballs, and fresh basil"
    },
    {
      name: "Global Cuisines",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-6gKLt1cHleQAwIGgxwKo1z2F.png",
      alt: "Authentic chicken tikka masala served with fragrant basmati rice and garlic naan bread"
    },
    {
      name: "Plant-Based Meals",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-HB7VmQrUj9OeTUK2q1gCp391.png",
      alt: "Hearty lentil and vegetable curry served over steamed brown rice"
    },
    {
      name: "Meal-Prep Friendly",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-WpDEsr5xnSZDDaQ4JgR9F8CQ.png",
      alt: "Herb-grilled salmon with roasted broccoli and sweet potato wedges"
    },
    {
      name: "Quick & On-the-Go",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-lunches/img-xKOXeBylIXj7Cwmc3COpkzU4.png",
      alt: "Protein-packed bento box with boiled eggs, cheese cubes, whole grain crackers, and fresh seasonal fruit"
    }
  ];

  const isChecked = useCallback(
    (preference: string) => {
      return watch("lunchPreferences")?.includes(preference);
    },
    [watch],
  );

  return (
    <div className="min-h-full flex flex-col">
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col px-3 md:p-6 text-[#1D283B] relative"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            What&apos;s your ideal lunch?
          </h1>
          <p className="mt-2 text-gray-600">
            We&apos;ll customize your lunch menu with quick and delicious options you&apos;ll love.
          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Choose your favorite lunch options and we&apos;ll create a personalized menu just for you!
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-6 grid grid-cols-2 md:grid-cols-3 gap-4">
        {lunchOptions.map(({ name, image, alt }) => (
          <React.Fragment key={name}>
            <Label
              htmlFor={name}
              className={cn(
                isChecked(name)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex flex-col rounded-xl border-black overflow-hidden cursor-pointer hover:shadow-lg transition-all"
              )}
            >
              <div className="relative w-full aspect-[4/3]">
              <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw,
                         (max-width: 1024px) 50vw,
                         33vw"
                  className="object-cover"
                  priority={lunchOptions.indexOf({ name, image, alt }) < 6}
                />
              </div>
              <div className="flex justify-between items-center p-4">
                <span className="font-bold">{name}</span>
                <Checkbox
                  checked={isChecked(name)}
                  id={name}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setValue("lunchPreferences", [
                        ...watch("lunchPreferences"),
                        name,
                      ]);
                    } else {
                      setValue(
                        "lunchPreferences",
                        watch("lunchPreferences").filter(
                          (pref) => pref !== name,
                        ),
                      );
                    }
                  }}
                />
              </div>
            </Label>
          </React.Fragment>
        ))}
      </div>
      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
      </form>

      </div>
  );
};

export const BreakfastPreferences = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof breakfastPreferencesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof breakfastPreferencesSchema>>({
    resolver: zodResolver(breakfastPreferencesSchema),
    defaultValues: {
      breakfastPreferences: formData.breakfastPreferences ?? [],
    },
  });

  const breakfastOptions = [
    {
      name: "Healthy Breakfasts",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-n6c0lgUTrc6qF2rqafuDU7On.png",
      alt: "Nutritious and balanced healthy breakfast options"
    },
    {
      name: "Plant-Based/Vegan Breakfast",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-BPdScM2oY6Pz85fOisQQJDCi.png",
      alt: "Avocado toast with cherry tomatoes and chia seeds"
    },
    {
      name: "Protein-Packed Breakfast",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-8E87dEfxENr6MxX20y3J61Ex.png",
      alt: "Greek yogurt bowl with granola, honey, and berries"
    },
    {
      name: "Sweet Breakfasts",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-f4SnyotYRv8JywVOuM3ljaGv.png",
      alt: "Stack of pancakes with maple syrup and fresh berries"
    },
    {
      name: "Savory Breakfasts",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-3jqQB2aVzltXetsZ1EXoUSxo.png",
      alt: "Breakfast burrito with eggs, cheese, beans, and salsa"
    },
    {
      name: "Quick and On-the-Go",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-fXeNfcvrImBV1QQvItLR8Y2Z.png",
      alt: "Banana, hard-boiled egg, and almonds"
    },
    {
      name: "Smoothie Bowls",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-qr9ISxwqLPvwoDWkK3BH6NA5.png",
      alt: "Acai smoothie bowl with granola and fruits"
    },
    {
      name: "Continental Breakfast",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-HK4bj5G4YkOKC1QAzQMhJ3XJ.png",
      alt: "Croissant with butter and jam, fresh fruit, and coffee"
    },
    {
      name: "Baked Breakfasts",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-rjo009TNPGphjZhxbqa3QE9A.png",
      alt: "Baked Egg Muffins:"
    },
    {
      name: "Classic American Breakfast",
      image: "https://mealgenius1.blob.core.windows.net/meals-images-breakfasts/img-mneGsqKl9hwcN4J97mArhH3u.png",
      alt: "Scrambled eggs, crispy bacon, toast, and hash browns"
    },
  ];

  const isChecked = useCallback(
    (preference: string) => {
      return watch("breakfastPreferences")?.includes(preference);
    },
    [watch],
  );

  return (
    <div className="min-h-screen flex flex-col"> {/* Added wrapper */}
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            What looks good for breakfast?
          </h1>
          <p className="mt-2 text-gray-600">
            We&apos;ll send you grab-and-go items and quick recipes to kickstart your day.
          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Select your favorite breakfast options and we&apos;ll customize your meal suggestions!
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-6 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {breakfastOptions.map(({ name, image, alt }) => (
          <React.Fragment key={name}>
            <Label
              htmlFor={name}
              className={cn(
                isChecked(name)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex flex-col rounded-xl border-black overflow-hidden cursor-pointer hover:shadow-lg transition-all"
              )}
            >
              <div className="relative w-full aspect-[4/3]">
              <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw,
                         (max-width: 1024px) 50vw,
                         33vw"
                  className="object-cover"
                  priority={breakfastOptions.indexOf({ name, image, alt }) < 6}
                />
              </div>
              <div className="flex justify-between items-center p-4">
                <span className="font-bold">{name}</span>
                <Checkbox
                  checked={isChecked(name)}
                  id={name}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setValue("breakfastPreferences", [
                        ...watch("breakfastPreferences"),
                        name,
                      ]);
                    } else {
                      setValue(
                        "breakfastPreferences",
                        watch("breakfastPreferences").filter(
                          (pref) => pref !== name,
                        ),
                      );
                    }
                  }}
                />
              </div>
            </Label>
          </React.Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
    </div>
  );
};

export const GoalsSelection = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof goalsSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof goalsSchema>>({
    resolver: zodResolver(goalsSchema),
    defaultValues: {
      goals: formData.goals ?? [],
      otherGoals: formData.otherGoals,
    },
  });

  const goalsList = [
    "🍳  Simplify cooking",
    "⏰  Save time",
    "🥗  Eat healthier",
    "📖  Get personalized recipes",
    "💰  Save money",
    "🛒  Smart grocery planning",
    "♻️  Reduce food waste",
    "🥦  Educate myself about nutrition",
    "✨  Other",
  ];

  const isChecked = useCallback(
    (goal: string) => {
      return watch("goals")?.includes(goal);
    },
    [watch],
  );

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            🎯 What are your goals with MealGenius?
          </h1>
          <p className="mt-2 text-gray-600">
            Select all that apply to you
          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Choose your priorities and we&apos;ll customize your experience accordingly!
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col gap-2.5">
        {goalsList.map((goal) => (
          <React.Fragment key={goal}>
            <Label
              htmlFor={goal}
              className={cn(
                isChecked(goal)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex justify-between rounded-xl border-black px-4 py-[18px] font-bold"
              )}
            >
              <div className="flex items-center">
                {goal}
              </div>

              <Checkbox
                checked={isChecked(goal)}
                id={goal}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("goals", [
                      ...watch("goals"),
                      goal,
                    ]);
                  } else {
                    setValue(
                      "goals",
                      watch("goals").filter(
                        (g) => g !== goal,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {goal === "✨  Other" && watch("goals").includes(goal) && (
              <div className="w-full">
                <Textarea
                  className=""
                  placeholder="Tell us about your other goals! We're here to help you achieve them."
                  {...register("otherGoals")}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};

export const CuisinePreferences = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof cuisinePreferencesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof cuisinePreferencesSchema>>({
    resolver: zodResolver(cuisinePreferencesSchema),
    defaultValues: {
      cuisinePreferences: formData.cuisinePreferences ?? [],
      otherCuisinePreferences: formData.otherCuisinePreferences,
    },
  });

  const cuisinePreferencesList = [
    { name: "Italian", icon: Icons.ItalianFlagIcon },
    { name: "Chinese", icon: Icons.ChineseFlagIcon },
    { name: "Mexican", icon: Icons.MexicanFlagIcon },
    { name: "Thai", icon: Icons.ThaiFlagIcon },
    { name: "French", icon: Icons.FrenchFlagIcon },
    { name: "Spanish", icon: Icons.SpanishFlagIcon },
    { name: "Japanese", icon: Icons.JapaneseFlagIcon },
    { name: "Indian", icon: Icons.IndianFlagIcon },
    { name: "Mediterranean & Middle Eastern", icon: Icons.MiddleEastFlagIcon },
    { name: "Greek", icon: Icons.GreekFlagIcon },
    { name: "Other", icon: Icons.InternationalFlagIcon },

    // ... other cuisines
  ];

  const cuisinePreferencesListOld = [
    "🇮🇹  Italian",
    "🇨🇳  Chinese",
    "🇫🇷  French",
    "🇪🇸  Spanish",
    "🇯🇵  Japanese",
    "🇮🇳  Indian",
    "🇬🇷  Greek",
    "🇹🇭  Thai",
    "🇲🇽  Mexican",
    "Other",
  ];

  const isChecked = useCallback(
    (cuisinePreference: string) => {
      return watch("cuisinePreferences")?.includes(cuisinePreference);
    },
    [watch],
  );

  return (
    <div className="min-h-screen flex flex-col">
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">
            🌍 What cuisines do you enjoy the most?
          </h1>
          {/* <p className="mt-3 text-lg">
            Your favorite flavors will inspire your meal plan!
          </p> */}
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Highlight your <strong>favorite cuisines</strong> and we&apos;ll spice up your meals with those <strong>beloved flavors</strong>.
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col gap-2.5">
        {cuisinePreferencesList.map(({ name, icon: FlagIcon }) => (
          <React.Fragment key={name}>
            <Label
              htmlFor={name}
              className={cn(
                isChecked(name)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
              )}
            >
              <div className="flex items-center">
                <div className="mr-4 flex items-center">
                  <FlagIcon /> {/* Render the w-6 h-6 flag icon */}
                </div>

                {name}
              </div>

              <Checkbox
                checked={isChecked(name)}
                id={name}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("cuisinePreferences", [
                      ...watch("cuisinePreferences"),
                      name,
                    ]);
                  } else {
                    setValue(
                      "cuisinePreferences",
                      watch("cuisinePreferences").filter(
                        (goal) => goal !== name,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {name === "Other" && watch("cuisinePreferences").includes(name) && (
              <Textarea
                className=""
                placeholder="Any other health info you'd like to share? Your secrets are safe with us!"
                {...register("otherCuisinePreferences")}
              />
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  </div>

  );
};


export const FavoriteTastes = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof favoriteTastesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();


  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof favoriteTastesSchema>>({
    resolver: zodResolver(favoriteTastesSchema),
    defaultValues: {
      tastePreferences: formData.tastePreferences ?? [],
      otherTastePreferences: formData.otherTastePreferences,
    },
  });

  const tastePreferencesList = [
    { name: "🌶️    Spicy - Love the heat? Add some spice to your meals."},
    { name: "🍬    Sweet - For a delightful hint of sweetness." },
    { name: "🍋    Sour - Enjoy the zest? Choose tangy and citrusy flavors." },
    { name: "🌿    Herbal - Prefer fresh, herbal notes in your dishes." },
    { name: "🧂    Savory - Favor rich, umami flavors." },
    { name: "🥓    Smoky - Appreciate the aroma and taste of smoke-infused foods." },
    { name: "⚖️    Balanced - Like a little bit of everything? Go for a balanced mix of flavors." },
    { name: "🌍    Other" }
  ];

  const tastePreferencesList1 = [
    {
      title: "🌶️ Spicy",
      description: "Love the heat? Add some spice to your meals.",
    },
    {
      title: "🍬 Sweet",
      description: "For a delightful hint of sweetness.",
    },
    {
      title: "🍋 Sour",
      description: "Enjoy the zest? Choose tangy and citrusy flavors.",
    },
    {
      title: "🌿 Herbal",
      description: "Prefer fresh, herbal notes in your dishes.",
    },
    {
      title: "🧂 Savory",
      description: "Favor rich, umami flavors.",
    },
    {
      title: "🥓 Smoky",
      description: "Appreciate the aroma and taste of smoke-infused foods.",
    },
    {
      title: "⚖️ Balanced",
      description: "Like a little bit of everything? Go for a balanced mix of flavors.",
    },
    {
      title: "🌍 Other",
      description: "Any other tastes you'd like to share?",
    },
  ];

  const isChecked = useCallback(
    (tastePreference: string) => watch("tastePreferences")?.includes(tastePreference),
    [watch]
  );

  return (
    <div className="min-h-screen flex flex-col">
    <form onSubmit={handleSubmit(onValid)} className="flex flex-col px-3 md:p-6 text-[#1D283B]">
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">
          What flavors do you love the most?
          </h1>
          {/* <p className="mt-3 text-lg">
            Your favorite flavors will inspire your meal plan!
          </p> */}
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Pinpoint your <strong>preferred flavors</strong> and we&apos;ll tailor your meal plans to dance with your taste buds!
          </PopoverContent>
        </Popover>
      </div>
      <div className="my-3 flex flex-col gap-2.5">
        {tastePreferencesList1.map(({ title, description  }) => (
          <React.Fragment key={title}>
            <Label
              htmlFor={title}
              className={cn(
                isChecked(title)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
              )}
            >
              <div className="flex items-center">
                <div className="flex items-center">
                </div>

                <div className="flex flex-col gap-2">
                  <div>{title}</div>
                  <div className="text-sm md:text-base font-normal italic">{description}</div>
                </div>
              </div>

              <Checkbox
                checked={isChecked(title)}
                id={title}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("tastePreferences", [
                      ...watch("tastePreferences"),
                      title,
                    ]);
                  } else {
                    setValue(
                      "tastePreferences",
                      watch("tastePreferences").filter(
                        (goal) => goal !== title,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {title === "🌍 Other" && watch("tastePreferences").includes(title) && (
              <Textarea
                className=""
                placeholder="Any other tastes you'd like to share?"
                {...register("otherTastePreferences")}
              />
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
      </form>
      </div>
  );
};


export const FavoriteDishes = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof favoriteDishesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof favoriteDishesSchema>>({
    resolver: zodResolver(favoriteDishesSchema),
    defaultValues: {
      favoriteDishes: formData.favoriteDishes ?? [],
    },
  });

  const [tags, setTags] = useState<Tag[]>([]);

  const tagSuggestions = [
    "🥤 Smoothies",
    "🍣 Sushi",
    "🥗 Salads",
    "🍚 Rice Dishes",
    "🍝 Pasta Dishes",
    "🐠 Seafood",
    "Poke bowls",
    "🍗 Chicken Dishes",
    "🍖 Beef Dishes",
    "🍲 Soups and Stews",
    "Curries",
    "Grilled Foods",
    "Stir-Fries",
    "🌮 Tacos and Burritos",
    "🍔 Burgers",
    "Sandwiches and Wraps",
    "Casseroles",
    "Desserts and Sweets",
    "🍕 Pizza",
    "Breakfast and Brunch Foods",
  ];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold ">
            😋 Select your favorite types of dishes
          </h1>
          <p className="text-sm md:text-lg">Choose or type in any that you enjoy. </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Tell us your favorites to <strong>customize your menu</strong>. We&apos;ll craft meals that highlight your <strong>preferred dish styles</strong>, ensuring you always look forward to mealtime!
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col">
        <TagInput
          placeholder="Type in your favorite dish types, or pick from below.."
          tags={tags}
          className="sm:min-w-[450px]"
          setTags={(newTags) => {
            setTags(newTags);
            setValue("favoriteDishes", newTags as [Tag, ...Tag[]]);
          }}
          tagSuggestions={tagSuggestions}
          downLabel="When typing separate categories with a comma!"
        />
      </div>

      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};


export const MustHaveIngredients = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof mustHaveIngredientsSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof mustHaveIngredientsSchema>>({
    resolver: zodResolver(mustHaveIngredientsSchema),
    defaultValues: {
      mustHaveIngredients: formData.mustHaveIngredients ?? [],
    },
  });

  const [tags, setTags] = useState<Tag[]>([]);

  const tagSuggestions = [
    "Spinach and Mixed Greens 🍃",
    "Berries 🍓",
    "Avocados 🥑",
    "Rice 🍚",
    "Pasta 🍝",
    "Spicy food 🌶️",
    "Potatoes 🥔",
    "Broccoli 🥦",
    "Chicken🍗",
    "Eggs 🥚",
    "Chickpeas and Lentils 🌱",
    "Oats 🌾",
    "Almonds and Walnuts 🥜",
    "Olive Oil 🫒",
    "Almond Milk 🥛",
    "Cheese 🧀",
  ];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col text-[#1D283B] px-3 md:p-6 "
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text:lg md:text-2xl font-bold ">
            🛒 What must-have items are always in your grocery cart?
          </h1>
          {/* <p className="mt-3 text:sm md:text-lg">
            Let us know so we can include your essentials!
          </p> */}
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Share your go-to items to <strong>tailor your meals</strong> with your favorites. This ensures your grocery list is always stocked with <strong>ingredients you can&apos;t do without</strong>.
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col">
        <TagInput
          placeholder="E.g. Garlic, Onion, Olive oil.."
          tags={tags}
          className="sm:min-w-[450px]"
          setTags={(newTags) => {
            setTags(newTags);
            setValue("mustHaveIngredients", newTags as [Tag, ...Tag[]]);
          }}
          tagSuggestions={tagSuggestions}
          downLabel="When typing separate categories with a comma!"
        />
      </div>
      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};


export const UnlikedIngredients = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof unlikedIngredientsSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof unlikedIngredientsSchema>>({
    resolver: zodResolver(unlikedIngredientsSchema),
    defaultValues: {
      unlikedIngredients: formData.unlikedIngredients ?? [],
    },
  });

  const [tags, setTags] = useState<Tag[]>([]);

  const tagSuggestions = [
    "Dairy Products 🥛",
    "Meat 🍖",
    "Eggs 🥚",
    "Pork 🐖",
    "Beef 🐄",
    "Alcohol 🍷",
    "Strong Cheeses 🧀",
    "Bitter Vegetables 🥦",
    "Processed and High-Sugar Foods 🍭",
  ];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold ">
            🚫 Any ingredients or food you&apos;re not a fan of?{" "}
          </h1>
          {/* <p className="mt-3 text-lg">
            Help us avoid what you don't like for a happier mealtime.{" "}
          </p> */}
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
                List your less preferred or avoided items to <strong>refine your grocery list</strong>. This way, we ensure your meal plans are filled with <strong>foods you love</strong> and <strong>none that you don&apos;t</strong>.
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col">
        <TagInput
          placeholder="E.g. Garlic, Onion, Olive oil.."
          tags={tags}
          className="sm:min-w-[450px]"
          setTags={(newTags) => {
            setTags(newTags);
            setValue("unlikedIngredients", newTags as [Tag, ...Tag[]]);
          }}
          downLabel="When typing separate categories with a comma!"
          tagSuggestions={tagSuggestions}
        />
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};


export const IdealCookingTime = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof idealCookingTimeSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof idealCookingTimeSchema>>({
    resolver: zodResolver(idealCookingTimeSchema),
    defaultValues: {
      idealCookingTime: formData.idealCookingTime,
    },
  });

  const idealCookingTimeList = [
    {
      title: "🚀 Quick and Simple",
      description: "Ideal for those busy days or when you want deliciousness without the wait",
    },
    {
      title: "⏳ A Bit of Time, A Lot of Flavor",
      description: "You have some time to spare and enjoy a little culinary adventure without too much commitment.",
    },
    {
      title: "👩‍🍳  Savor the Proces",
      description: "For those who find joy in the journey of cooking, no matter how long it takes.",
    },
    {
      title: "🔄 Flexible Chef",
      description: "ou're adaptable – some days you're all about speed, and others you're ready to take it slow.",
    },
  ];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-bold ">
          How much time do you want to spend in the kitchen?{" "}
          </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Your <strong>cooking time preference</strong> shapes your <strong>meal plan</strong>. Quick choices lead to <strong>faster meals</strong>; leisurely options offer <strong>richer culinary experiences</strong>. It&apos;s about finding recipes that <strong>fit your life</strong> and <strong>delight your palate</strong>.          </PopoverContent>
        </Popover>
      </div>

      <RadioGroup
        className="my-3"
        value={watch("idealCookingTime")}
        onValueChange={(value) => setValue("idealCookingTime", value as any)}
      >
        {idealCookingTimeList.map(({ title, description }) => (
          <Label
            htmlFor={title}
            key={title}
            className={cn(
              watch("idealCookingTime") === title
                ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                : "border bg-white",
              "flex items-center justify-between rounded-xl border-black px-4 py-[18px] font-bold capitalize",
            )}
          >
            <div className="flex flex-col gap-2">
              <div>{title}</div>
              <div className="text-sm md:text-base font-normal italic">{description}</div>
            </div>
            <RadioGroupItem value={title} id={title} />
          </Label>
        ))}
      </RadioGroup>
      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};



export const MeasuringUnit = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof measuringUnitSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof measuringUnitSchema>>({
    resolver: zodResolver(measuringUnitSchema),
    defaultValues: {
      ingredientsWeightUnit: formData.weightUnit ?? "lbs",
      liquidUnit: formData.liquidUnit ?? "Ounces",
      temperatureUnit: formData.temperatureUnit ?? "F°",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className=" flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">
            🎯 Set up your measuring units
          </h1>
          <p className="text-sm md:text-base mt-4">
            Toggle your choices for how we&apos;ll display measures in your meal
            plan.
          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Select <strong>ounces</strong> or <strong>liters</strong>, and <strong>Fahrenheit</strong> or <strong>Celsius</strong> to tailor recipes to your style. Simple, precise, personal cook with ease.          </PopoverContent>
        </Popover>
      </div>

      <div className="relative md:mt-6">
        <div className="ml-55 my-4 flex w-full items-center justify-between">
          <div className="flex items-center">
            <Icons.WeighingScaleIcon className="ml-55" />
            <label className="ml-6 font-semibold text-black">
              Weighing Ingredients
            </label>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 font-bold text-black">
            <button
              type="button"
              className={`rounded-lg px-2.5 py-2 ${
                watch("ingredientsWeightUnit") === "lbs" ? "bg-black text-white" : ""
              }`}
              onClick={() => setValue("ingredientsWeightUnit", "lbs")}
            >
              lbs
            </button>
            <button
              type="button"
              className={`rounded-lg px-2.5 py-2 ${
                watch("ingredientsWeightUnit") === "kg" ? "bg-black text-white" : ""
              }`}
              onClick={() => setValue("ingredientsWeightUnit", "kg")}
            >
              kg
            </button>
          </div>
        </div>
      </div>

      <hr className="border-t border-gray-300" />

      <div className="mt-6">
        <div className="my-4 flex items-center justify-between">
          <div className="flex items-center">
            <Icons.MeasuringLiquidsIcon />
            <label className="ml-6 font-semibold text-black">
              Measuring Liquids
            </label>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 font-bold text-black">
            <button
              type="button"
              className={`rounded-lg px-2.5 py-2 ${
                watch("liquidUnit") === "Ounces" ? "bg-black text-white" : ""
              }`}
              onClick={() => setValue("liquidUnit", "Ounces")}
            >
              Ounces
            </button>
            <button
              type="button"
              className={`rounded-lg px-2.5 py-2 ${
                watch("liquidUnit") === "Liters" ? "bg-black text-white" : ""
              }`}
              onClick={() => setValue("liquidUnit", "Liters")}
            >
              Liters
            </button>
          </div>
        </div>
      </div>

      <hr className="border-t border-gray-300" />
      <div className="mt-6">
        <div className="my-4 flex items-center justify-between">
          <div className="flex items-center">
            <Icons.MeasuringTemperatureIcon />
            <label className="ml-6 font-semibold text-black">
              Kitchen Thermometer
            </label>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 font-bold text-black">
            <button
              type="button"
              className={`rounded-lg px-2.5 py-2 ${watch("temperatureUnit") === "F°" ? "bg-black text-white" : ""}`}
              onClick={() => setValue("temperatureUnit", "F°")}
            >
              F°
            </button>
            <button
              type="button"
              className={`rounded-lg px-2.5 py-2 ${watch("temperatureUnit") === "C°" ? "bg-black text-white" : ""}`}
              onClick={() => setValue("temperatureUnit", "C°")}
            >
              C°
            </button>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};
export const End = () => {
  const { formData, setCurrentStep } = useOnboardingContext();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function handleContinue() {
    startTransition(() => {
      setCurrentStep(1); // Reset step counter for next section
    });
    router.push("/onboarding/nutrition-goals/steps");
  }

  return (
    <div className="relative flex flex-1 flex-col items-center justify-between">
      <div className="flex h-full flex-col px-6">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold text-[#1D283B] mt-5">
            MealGenius makes it easy to achieve your health goals
          </h1>

          <div className="w-full max-w-2xl mt-12 space-y-6">
            <div className="rounded-3xl bg-[#FFF6F1] border border-[#FFEBE0] p-8">
              <div className="flex flex-col items-center gap-4">
                <Icons.clock className="size-12 text-[#1D283B]" />
                <div>
                  <p className="text-xl font-bold text-[#1D283B]">
                    Quick & Easy Recipes, Right on Time!
                  </p>
                  <p className="text-[#1D283B]/80 mt-2">
                    Hand-picked, easy to make recipes tailored to your unique goals, and dietary needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#FFF6F1] border border-[#FFEBE0] p-8">
              <div className="flex flex-col items-center gap-4">
                <Icons.groceryListCheckout className="size-12 text-[#1D283B]" />
                <div>
                  <p className="text-xl font-bold text-[#1D283B]">
                    Grocery shopping made smarter
                  </p>
                  <p className="text-[#1D283B]/80 mt-2">
                    Organized, educational shopping lists save you time while teaching you about the ingredients fueling your success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 left-0 w-full backdrop-blur-md bg-white/70 p-3 shadow-lg">
        <Button
          className="w-full items-center gap-2 !font-bold"
          variant="default"
          size="lg"
          onClick={handleContinue}
        >
          Continue
          <Icons.arrowRight />
        </Button>
      </div>
    </div>
  );
};


export const tailorMyTasteSteps = {
  1: GoalsSelection,
  2: BreakfastPreferences,
  3: LunchPreferences,
  4: DinnerPreferences,
  5: SnackPreferences,
  6: CuisinePreferences,
  7: MustHaveIngredients,
  8: UnlikedIngredients,
  9: FavoriteTastes,
  10: MeasuringUnit, // This is now our last step
  11: End,
} as const; // Add 'as const' for better type safety

export const TAILOR_MY_TASTE_STEPS_COUNT =
  Object.keys(tailorMyTasteSteps).length;
