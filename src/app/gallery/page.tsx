"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";

const galleryImages = [
  { src: "/1.jpg", alt: "ACM Event Workshop", title: "Technical Workshop" },
  { src: "/2.jpg", alt: "Hackathon Team Discussion", title: "Hackathon Collaboration" },
  { src: "/3.jpg", alt: "Seminar Presentation", title: "Tech Talk Series" },
  { src: "/4.jpg", alt: "Group Photo of Attendees", title: "ACM SRM AP Team" },
  { src: "/5.jpg", alt: "ACM ROCS Conference", title: "ACM ROCS Flagship Event" },
  { src: "/6.jpg", alt: "Hands-on Programming Session", title: "CodeSprint Bootcamp" },
  { src: "/7.jpg", alt: "Speaker Session", title: "Guest Lecture Series" },
  { src: "/8.jpg", alt: "IdeaForge Challenge Presentation", title: "IdeaForge Challenge" },
];

export default function GalleryPage() {
  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Life at ACM"
          subtitle="A visual journey through our workshops, coding hackathons, technical conferences, and student community events."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {galleryImages.map((image, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-2xl bg-surface border border-border shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 25vw"
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-text/80 via-dark-text/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-semibold tracking-wide">
                    {image.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
