# MealGenius frontend design brief

Preserve the recognizable MealGenius interface. Use the existing mascot, peach backgrounds, dark outlines, rounded cards, and yellow selected states. Follow the [product screenshot](../docs/images/mealgenius-preview.png) and nearby components when making a visual change.

## Portfolio visitor flow

- Landing page offers a clear entry to the sample dashboard once it is available.
- The dashboard labels the profile and plan as sample data. Visitors can browse meals, open a recipe, and check off grocery items without an account.
- The lunch questionnaire keeps its existing card labels and selection behavior. Use local images with a consistent crop and a fallback that preserves the card layout and text.

Use semantic controls with visible keyboard focus. Give meaningful images alternative text and keep decorative images silent. Check text wrapping, card alignment, and useful empty or failure states at narrow and wide widths. Keep deployment and backend integration decisions with their own issues.
