export type LoginRequest = {
  Username: string;
  Password: string;
};

export type LoginResponse = {
  Email: string;
  Message: string;
  Status: UserStatus;
  token: string;
};

export type LoginEmailRequest = {
  EmailOrUsername: string;
};

export type LoginEmailResponse = {
  Message: string;
  Status: UserStatus;
  Email: string;
};


export enum UserStatus {
  Active = 0,
  UserNotFound = 1,
  PasswordNotSet = 2,
  AccountNotConfirmed = 3,
  PaymentRequired = 4,
  IncorrectPassword = 5,
  InputsbutNoDashboards = 6

}




export type LoginPasswordRequest = {
  Email: string;
  Password: string;
};

export type LoginPasswordResponse = {
  Email: string;
  Message: string;
  Status: UserStatus;
  Token: string;
};

export type LogoutResponse = {
  Message: string;
};
export type ConfirmEmailRequest = {
  UserId: string;
  Token: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export interface ForgotPasswordResponse {
  Message: string;
  isEmailSent: boolean;
}

export type ConfirmEmailResponse = {
  Message: string;
  Status: UserStatus;
  ConfirmedAt: string;
  isExpired: boolean;
  Email: string;
  Token: string;
};

export type RegisterResponse = {
  Email: string;
  Message: string;
  Status: UserStatus;
  Token: string;
};

export type RegisterRequest = {
  UserDetails: {
    Email: string;
    Name: string;
    Age: string;
    Sex: string;
    GenderIdentity: string;
    Weight: string;
    Height: string;
    ActivityLevel: string;
  };
  HealthAndNutritionPreferences: {
    NutritionalGoals: string[];
    NutritionKnowledgeLevel: string;
    WeightManagementSpecifics: string;
    GoalWeight: string;
    WeightPacePreference: string;
    DietaryPreferences: {
      FoodSource: string[];
      MacronutrientFocus: string[];
    };
    FoodAllergies: string[];
    ManagingHealthConditions: string[];
    ManagingMentalHealthConditions: string[];
    AdditionalNutritionalInformation: string;
  };
  MealPlanPreferences: {
    MealSizePreference: string;
    FavoriteCuisines: string[];
    FavoriteDishes: string[];
    FavoriteDishCategories: string[];
    CookingSkillLevel: string;
    GroceryListPreferences: {
      ShoppingStyle: string;
      StapleItems: string[];
      DislikedIngredients: string[];
      IdealCookingPeriodOfTime: string;
      KitchenAppliancesAvailable: string[];
    };
    SnackingHabits: string;
    SupplementUse: string[];
    BudgetConstraints: string;
  };
  fbp: string;
  fbc: string;
  clientIp:string;
  userAgent: string;
};

export type MessageResponse = {
  Message: string;
};

export type SetupUsernameRequest = {
  UserId: string;
  UserName: string;
};

export type SetupPasswordRequest = {
  UserId: string;
  Password: string;
};
export type SetupPasswordResponse = {
  Message: string;
  Email: string;
};
export type ResetPasswordRequest = {
  Token: string;
  Password: string;
};
export type ResetPasswordResponse = {
  Email: string;
  Message: string;
  Status: UserStatus;
  Token: string;
};

export type ConfirmAccessRequest = {
  Token: string;
};

export type ConfirmAccessResponse = {
  Email: string;
  Message: string;
  Status: UserStatus;
  Token: string;
};
