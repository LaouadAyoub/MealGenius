import { z } from "zod";

export type FormData =
  z.infer<typeof snackPreferencesSchema> &
  z.infer<typeof goalsSchema> &
  z.infer<typeof dinnerPreferencesSchema> &
  z.infer<typeof breakfastPreferencesSchema> &
  z.infer<typeof lunchPreferencesSchema> &
  z.infer<typeof nameSchema> &
  z.infer<typeof ageSchema> &
  z.infer<typeof sexeSchema> &
  z.infer<typeof weightHeightSchema> &
  z.infer<typeof activityLevelSchema> &
  z.infer<typeof mainGoalSchema> &
  z.infer<typeof weightGoalSchema> &
  z.infer<typeof nutritionKnowledgeSchema> &
  z.infer<typeof dietaryPreferencesSchema> &
  z.infer<typeof dietaryPreferencesMacrosSchema> &
  z.infer<typeof foodAllergiesSchema> &
  z.infer<typeof healthConditionsSchema> &
  z.infer<typeof mentalHealthConditionsSchema> &
  z.infer<typeof servingPreferenceSchema> &
  z.infer<typeof cuisinePreferencesSchema> &
  z.infer<typeof favoriteDishesSchema> &
  z.infer<typeof mustHaveIngredientsSchema> &
  z.infer<typeof unlikedIngredientsSchema> &
  z.infer<typeof idealCookingTimeSchema> &
  z.infer<typeof appliancePreferencesSchema> &
  z.infer<typeof budgetSchema>&
  z.infer<typeof measuringUnitSchema>&
  z.infer<typeof favoriteTastesSchema>&
  z.infer<typeof emailSchema>;

export const snackPreferencesSchema = z.object({
  snackPreferences: z.array(z.string()),
});


export const breakfastPreferencesSchema = z.object({
  breakfastPreferences: z.array(z.string()),
});
export const dinnerPreferencesSchema = z.object({
  dinnerPreferences: z.array(z.string()),
});

export const lunchPreferencesSchema = z.object({
  lunchPreferences: z.array(z.string()),
});

export const emailSchema = z.object({
  email: z.string().email("Must be a valid email address"),
});

export const nameSchema = z.object({
  name: z.string().min(1, "Please enter your name"),
});

export const ageSchema = z.object({
  age: z.string().min(1, "Please enter your age"),
});

export const sexeSchema = z.object({
  sexe: z.string().min(1, "Please select your sex"),
  otherSexeDetails: z.string().optional(),
});

// export const genderIdentitySchema = z.object({
//   genderIdentity: z.string().min(1, "Please enter your name"),
//   selfIdentityDescription: z.optional(z.string()),
// });

export const weightHeightSchema = z.object({
  weight: z.string().min(1, "Please enter your weight"),
  height: z.string().min(1, "Please enter your height"),
  weightUnit: z.enum(["lbs", "kg"]),
  heightUnit: z.enum(["cm", "ft"]),
});

export const activityLevelSchema = z.object({
  activityLevel: z.string().min(1, "Please select your activity level"),
});

export const mainGoalSchema = z.object({
  mainGoals: z.array(z.string()).max(3),
  otherMainGoals: z.optional(z.string()),

});

export const weightGoalSchema = z.object({
  weightGoal: z.string().optional(),
  weightGoalUnit: z.enum(["lbs", "kg"]).optional(),
  pace: z.enum(["Gradual progress", "Quick progress"]).optional(),
});

export const measuringUnitSchema = z.object({
  ingredientsWeightUnit: z.enum(["lbs", "kg"]),
  liquidUnit: z.enum(["Ounces", "Liters"]),
  temperatureUnit: z.enum(["F°", "C°"]),
});




export const nutritionKnowledgeSchema = z.object({
  nutritionKnowledge: z.enum([
    "Beginner",
    "Somewhat Knowledgeable",
    "Intermediate",
    "Very Knowledgeable",
  ]),
});

export const dietaryPreferencesSchema = z.object({
  dietaryPreferences: z.array(z.string()),
  otherDietaryPreferences: z.optional(z.string()),
});

export const dietaryPreferencesMacrosSchema = z.object({
  dietaryPreferencesMacros: z.array(z.string()),
  otherDietaryPreferencesMacros: z.optional(z.string()),
});

export const foodAllergiesSchema = z.object({
  FoodAllergies: z.array(z.string()),
  otherFoodAllergies: z.optional(z.string()),
});

export const healthConditionsSchema = z.object({
  healthConditions: z.array(z.string()),
  otherHealthConditions: z.optional(z.string()),
});

export const mentalHealthConditionsSchema = z.object({
  mentalHealthConditions: z.array(z.string()),
  otherMentalHealthConditions: z.optional(z.string()),
});

export const servingPreferenceSchema = z.object({
  servingPreference: z.enum([
    "🥗 Fresh and Fast",
    "📦 Batch-Chef Brilliance",
    "🔄 A Blend of Both",
  ]),
});

export const cuisinePreferencesSchema = z.object({
  cuisinePreferences: z.array(z.string()),
  otherCuisinePreferences: z.optional(z.string()),
});

export const goalsSchema = z.object({
  goals: z.array(z.string()),
  otherGoals: z.string().optional(),
});


export const favoriteTastesSchema = z.object({
  tastePreferences: z.array(z.string()),
  otherTastePreferences: z.string().optional(),
});

export const favoriteDishesSchema = z.object({
  favoriteDishes: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
    }),
  ),
});

// export const shoppingStyleSchema = z.object({
//   shoppingStyle: z.enum(["Minimalist", "Adventurous", "Balanced"]),
// });

export const mustHaveIngredientsSchema = z.object({
  mustHaveIngredients: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
    }),
  ),
});
export const unlikedIngredientsSchema = z.object({
  unlikedIngredients: z.array(
    z.object({
      id: z.string(),
      text: z.string(),
    }),
  ),
});

export const idealCookingTimeSchema = z.object({
  idealCookingTime: z.enum([
    "🚀 Quick and Simple",
    "⏳ A Bit of Time, A Lot of Flavor",
    "👩‍🍳  Savor the Proces",
    "🔄 Flexible Chef",
  ]),
});

export const appliancePreferencesSchema = z.object({
  appliancePreferences: z.array(z.string()),
  otherAppliancePreferences: z.optional(z.string()),
});

// export const snackFrequencySchema = z.object({
//   snackFrequency: z.enum(["Frequently", "Occasionally", "Rarely", "Never"]),
// });

// export const supplementsSchema = z.object({
//   supplements: z.array(z.string()),
//   otherSupplements: z.optional(z.string()),
// });

export const budgetSchema = z.object({
  budget: z.enum(["Strict Budget", "Moderate Budget", "No Constraints"]),
});
