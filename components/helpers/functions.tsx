import { ResumePatch } from "@/types/resume";

type PlainObject = Record<string, unknown>;

const isPlainObject = (value: unknown): value is PlainObject => {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return prototype === Object.prototype || prototype === null;
};

const hasValidId = (
  value: unknown,
): value is PlainObject & { id: string | number } => {
  return (
    isPlainObject(value) &&
    (typeof value.id === "string" || typeof value.id === "number")
  );
};

const recursiveFn = (
  original: PlainObject,
  update: PlainObject,
): PlainObject => {
  const updatedObject = { ...original };

  for (const [key, value] of Object.entries(update)) {
    const existingValue = updatedObject[key];

    // 1. Recursively merge nested objects
    if (isPlainObject(value) && isPlainObject(existingValue)) {
      updatedObject[key] = recursiveFn(existingValue, value);
    }

    // 2. Handle arrays
    else if (Array.isArray(value)) {
      // Empty arrays replace existing arrays
      if (value.length === 0) {
        updatedObject[key] = [];
        continue;
      }

      // Merge arrays of objects with IDs
      if (Array.isArray(existingValue) && value.every(hasValidId)) {
        const updatedArray = [...existingValue];

        for (const item of value) {
          const index = updatedArray.findIndex(
            (existing) => hasValidId(existing) && existing.id === item.id,
          );

          if (index !== -1) {
            const existing = updatedArray[index];

            updatedArray[index] = isPlainObject(existing)
              ? recursiveFn(existing, item)
              : item;
          } else {
            updatedArray.push(item);
          }
        }

        updatedObject[key] = updatedArray;
      } else {
        // Replace arrays that don't follow the ID merge strategy
        updatedObject[key] = value;
      }
    }

    // 3. Replace primitive values or incompatible types
    else {
      updatedObject[key] = value;
    }
  }

  return updatedObject;
};

const pickUpdatableFields = (updatedResume: ResumePatch) => {
  const updatedResumeCopy = { ...updatedResume };
  const invalidKeys = ["id", "userId", "createdAt", "updatedAt", "user"];

  for (const [key, value] of Object.entries(updatedResumeCopy)) {
    if (invalidKeys.includes(key) || value == null) {
      delete updatedResumeCopy[key as keyof ResumePatch];
    }
  }

  return updatedResumeCopy;
};

export { recursiveFn, pickUpdatableFields };
