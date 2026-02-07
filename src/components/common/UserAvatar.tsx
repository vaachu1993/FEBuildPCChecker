import React from "react";

interface UserAvatarProps {
  username: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Generate initials from username
 * Examples:
 * - "Alex Johnson" → "AJ"
 * - "john doe" → "JD"
 * - "SingleName" → "S"
 */
const getInitials = (name: string): string => {
  const trimmedName = name.trim();
  
  if (!trimmedName) return "?";
  
  const words = trimmedName.split(/\s+/);
  
  if (words.length === 1) {
    // Single word: return first letter uppercase
    return words[0][0].toUpperCase();
  }
  
  // Multiple words: return first letter of first two words
  return (words[0][0] + words[1][0]).toUpperCase();
};

const UserAvatar: React.FC<UserAvatarProps> = ({ username, size = "md" }) => {
  const initials = getInitials(username);
  
  // Size classes
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base"
  };
  
  return (
    <div
      className={`${sizeClasses[size]} bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg shadow-yellow-500/30`}
      aria-label={`Avatar for ${username}`}
      role="img"
    >
      {initials}
    </div>
  );
};

export default UserAvatar;
