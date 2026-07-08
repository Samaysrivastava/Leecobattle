import { useState } from "react";

const UserAvatar = ({
  username,
  avatar,
  size = "h-20 w-20",
  className = "",
}) => {
  const [imageError, setImageError] = useState(false);

  const showImage =
    avatar &&
    avatar.trim() !== "" &&
    !imageError;

  if (showImage) {
    return (
      <img
        src={avatar}
        alt={username}
        onError={() => setImageError(true)}
        className={`
          ${size}
          rounded-full
          object-cover
          border-2
          border-violet-500
          shadow-[0_0_25px_rgba(124,58,237,0.45)]
          ${className}
        `}
      />
    );
  }

  return (
    <div
      className={`
        ${size}
        flex
        items-center
        justify-center
        rounded-full
        bg-gradient-to-br
        from-violet-500
        to-fuchsia-600
        text-white
        font-black
        shadow-[0_0_25px_rgba(124,58,237,0.45)]
        ${className}
      `}
    >
      {username[0].toUpperCase()}
    </div>
  );
};

export default UserAvatar;