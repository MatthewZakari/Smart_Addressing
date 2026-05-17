export const generateShortCode = (city = "ABJ") => {
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `AJO-${rand}-${city}`;
};
