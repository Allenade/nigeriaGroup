export function PhotoGallery() {
  const photos = [
    { id: 1, src: "/gallery/photo1.jpg", alt: "Event 1" },
    { id: 2, src: "/gallery/photo2.jpg", alt: "Event 2" },
    { id: 3, src: "/gallery/photo3.jpg", alt: "Event 3" },
    { id: 4, src: "/gallery/photo4.jpg", alt: "Event 4" },
    { id: 5, src: "/gallery/photo5.jpg", alt: "Event 5" },
    { id: 6, src: "/gallery/photo6.jpg", alt: "Event 6" },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Photo Gallery</h3>
      
      <div className="grid grid-cols-2 gap-2">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="aspect-square bg-gray-200 rounded-lg overflow-hidden hover:opacity-90 transition-opacity cursor-pointer"
          >
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
              <span className="text-xs text-gray-500">Photo {photo.id}</span>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-3 py-2 px-3 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm rounded-md transition-colors">
        View All Photos
      </button>
    </div>
  );
}
