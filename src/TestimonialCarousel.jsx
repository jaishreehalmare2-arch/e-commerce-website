import React, { useState } from "react";

const slidesData = [
  [{ id: 1, text:"Nunc pulvinar molestie sem id blandit. Nunc venenatis interdum mollis. Aliquam finibusnulla quam, a iaculis justo finibus non. Suspendisse in fermentum nunc.Nunc pulvinar molestie sem id blandit. Nunc venenatis interdum mollis. ",name:"Michelle Williams",location: "Client, Los Angeles" ,}],
  [{ id: 2, text:"Nunc pulvinar molestie sem id blandit. Nunc venenatis interdum mollis. Aliquam finibusnulla quam, a iaculis justo finibus non. Suspendisse in fermentum nunc.Nunc pulvinar molestie sem id blandit. Nunc venenatis interdum mollis.", name:"Michelle Williams",location: "Client, Los Angeles" ,}],
  [{ id: 3, text:"Nunc pulvinar molestie sem id blandit. Nunc venenatis interdum mollis. Aliquam finibusnulla quam, a iaculis justo finibus non. Suspendisse in fermentum nunc.Nunc pulvinar molestie sem id blandit. Nunc venenatis interdum mollis.", name:"Michelle Williams",location: "Client, Los Angeles" ,}],
];

const ThreeSlideCarousel = () => {
  const [index, setIndex] = useState(0);

  const goToSlide = (i) => {
    if (i < 0) i = 0;
    if (i >= slidesData.length) i = slidesData.length - 1;
    setIndex(i);
  };

  return (
    <div className="carousel-container-vertical">
      {/* Vertical Dots */}
      <div className="dots-vertical">
        {slidesData.map((_, i) => (
          <span
            key={i}
            className={`dot ${index === i ? "active" : ""}`}
            onClick={() => goToSlide(i)}
          ></span>
        ))}
      </div>

      {/* Carousel Track */}
      <div className="carousel-track-wrapper">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slidesData.map((slide, i) => (
            <div className="carousel-slide" key={i}>
              {slide.map((card) => (
                <div className="carousel-card" key={card.id}>
                  <span className="quote">"</span>
                  <p>{card.text}</p>

                   <div className="testimonial-info">
               <p>{card.name}</p>
               <span>{card.location}</span>
                </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThreeSlideCarousel;
