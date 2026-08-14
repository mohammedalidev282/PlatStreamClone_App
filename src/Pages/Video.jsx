import React from "react";

function Video({
  thumbnail,
  duration,
  name,
  channel,
  views,
  uploadTime,
  description,
  logo,
}) {
  // Thumbnail URL
  const thumbnailUrl = `https://i.ytimg.com/vi/${thumbnail}/hqdefault.jpg`;

  return (
    <div className="w-full min-w-0">

      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
        <img
          src={thumbnailUrl}
          alt={name}
          className="w-full aspect-video object-cover"
        />

        {/* Duration */}
        <span className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 bg-black text-xs sm:text-sm px-1.5 py-0.5 sm:py-1 text-white rounded">
          {duration}
        </span>
      </div>

      {/* Details */}
      <div className="flex gap-2 sm:gap-3 mt-2">

        {/* Channel Logo */}
        <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
          <img
            src={logo}
            alt={channel}
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {/* Right Side Content */}
        <div className="min-w-0 flex-1">

          {/* Description / Title */}
          <h3 className="text-gray-800 text-sm sm:text-base font-bold line-clamp-2 leading-5 sm:leading-6">
            {description}
          </h3>

          {/* Channel */}
          <p className="text-gray-400 text-xs sm:text-sm mt-1 truncate">
            {channel}
          </p>

          {/* Views + Upload Time */}
          <p className="text-gray-500 text-xs sm:text-sm mt-1">
            {views} views. {uploadTime}
          </p>

        </div>
      </div>

    </div>
  );
}

export default Video;
