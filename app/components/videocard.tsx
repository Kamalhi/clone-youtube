"use client";
import React from "react";
import { Video } from "@/lib/homepage-data";

const VideoCard = ({
  thumbnail,
  title,
  channel,
  views,
  uploadedAt,
  duration,
  isLive = false,
  channelAvatar,
}: Video) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative w-full aspect-video rounded-xl overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        {isLive ? (
          <div className="absolute top-2 left-2 bg-red-600 px-1.5 py-0.5 rounded-sm tracking-wide">
            <p className="text-white md:text-[11px] uppercase font-semibold">
              live
            </p>
          </div>
        ) : (
          duration && (
            <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-sm bg-black/60">
              <p className="md:text-[12px] text-white">{duration}</p>
            </div>
          )
        )}
      </div>
      <div className="flex gap-3 pt-2.5 px-0.5">
        <img
          src={channelAvatar}
          alt={channel}
          className="w-9 h-9 rounded-full flex-shrink-0 object-cover mt-0.5"
        />
        <div className="flex-1 min-w-0">
          <p className="md:text-[14px] font-medium text-[#0f0f0f] leading-snug line-clamp-2 mb-1">
            {title}
          </p>
          <p className="md-text-[13px] text-[#606060] truncate hover:text-black">
            {channel}
          </p>
          <div className="md:text-[13px] text-[#606060]">
            {isLive ? (
              <>
                <div className="inline-block bg-red-600 px-1.5 py-0.5 rounded-sm mr-1 align-middle">
                  <p className="text-white font-semibold md-text-[8px] uppercase">
                    live
                  </p>
                </div>
                {views} watching
              </>
            ) : (
              `${views} views · ${uploadedAt}`
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
