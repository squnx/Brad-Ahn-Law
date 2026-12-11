
import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';

// ==================================================
// Brad Ahn Law YouTube Video Collection
// ==================================================

const videos = [
  {
    id: 'wo4_UzPugKg',
    title: 'Brad Ahn Law - Video 1',
  },
  {
    id: 'LcnsIKBlqk8',
    title: 'Brad Ahn Law - Video 2',
  },
];

const VideoModal = ({ show, onHide }) => {
  // ==================================================
  // Video Navigation State
  // ==================================================

  const [currentVideo, setCurrentVideo] = useState(0);

  // ==================================================
  // Navigate to Previous Video
  // ==================================================

  const handlePrevious = () => {
    setCurrentVideo((prev) =>
      prev > 0 ? prev - 1 : prev
    );
  };

  // ==================================================
  // Navigate to Next Video
  // ==================================================

  const handleNext = () => {
    setCurrentVideo((prev) =>
      prev < videos.length - 1 ? prev + 1 : prev
    );
  };

  // ==================================================
  // Reset Video Selection After Modal Closes
  // ==================================================

  const handleExited = () => {
    setCurrentVideo(0);
  };

  // ==================================================
  // Video Modal
  // ==================================================

  return (
    <Modal
      show={show}
      onHide={onHide}
      onExited={handleExited}
      centered
      dialogClassName="video-modal"
      aria-labelledby="video-modal-title"
    >
      <Modal.Header closeButton>
        <Modal.Title id="video-modal-title">
          Watch Our Videos
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* YouTube Video Player */}
        <div className="video-player-wrapper">
          {show && (
            <iframe
              key={videos[currentVideo].id}
              src={`https://www.youtube-nocookie.com/embed/${videos[currentVideo].id}?autoplay=1&rel=0&playsinline=1`}
              title={videos[currentVideo].title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>

        {/* Video Navigation */}
        <div className="video-navigation">
          <button
            type="button"
            className="video-nav-button"
            onClick={handlePrevious}
            disabled={currentVideo === 0}
          >
            <i className="bi bi-chevron-left"></i>
            Previous
          </button>

          <span className="video-counter">
            {currentVideo + 1} of {videos.length}
          </span>

          <button
            type="button"
            className="video-nav-button"
            onClick={handleNext}
            disabled={currentVideo === videos.length - 1}
          >
            Next
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        {/* Video Navigation Dots */}
        <div className="video-indicators">
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              className={`video-dot ${
                currentVideo === index ? 'active' : ''
              }`}
              onClick={() => setCurrentVideo(index)}
              aria-label={`Watch video ${index + 1}`}
              aria-pressed={currentVideo === index}
            />
          ))}
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default VideoModal;