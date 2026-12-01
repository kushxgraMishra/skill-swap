// Starter profiles shown in the community directory.
export const starterSkills = [
  { id: 1, name: "Aarav Sharma", initials: "AS", teach: "Java Programming", learn: "UI/UX Design", category: "Technology", level: "Intermediate", color: "purple" },
  { id: 2, name: "Simran Kapoor", initials: "SK", teach: "UI/UX Design", learn: "Web Development", category: "Design", level: "Advanced", color: "pink" },
  { id: 3, name: "Rohan Verma", initials: "RV", teach: "Web Development", learn: "Video Editing", category: "Technology", level: "Intermediate", color: "blue" },
  { id: 4, name: "Ananya Singh", initials: "AS", teach: "Guitar", learn: "Photography", category: "Music", level: "Beginner", color: "orange" },
  { id: 5, name: "Kabir Mehta", initials: "KM", teach: "Photography", learn: "Java Programming", category: "Design", level: "Advanced", color: "green" },
  { id: 6, name: "Meera Joshi", initials: "MJ", teach: "Spanish", learn: "Public Speaking", category: "Language", level: "Intermediate", color: "pink" },
];

export const categories = ["Technology", "Design", "Music", "Language", "Fitness", "Business"];
export const levels = ["Beginner", "Intermediate", "Advanced"];

// Read saved browser data safely so one invalid value does not stop the app.
export function readSavedValue(key, fallback) {
  try {
    const savedValue = localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : fallback;
  } catch {
    return fallback;
  }
}

export function writeSavedValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
