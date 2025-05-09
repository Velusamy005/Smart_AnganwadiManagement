import React, { useState, useEffect } from "react";
import { IconButton } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import { styled } from "@mui/material/styles";

const images = [
  "/assets/image.jpg",
  "/assets/nutrions.jpg",
  "/assets/protein.jpg",
  "/assets/height.jpg",
];

const SliderContainer = styled("div")({
  width: "100vw", // Full width of the screen
  height: "100vh", // Full height of the screen
  position: "relative",
  overflow: "hidden",
});

const ImageSlide = styled("img")(({ active }) => ({
  width: "100vw",
  height: "100vh",
  objectFit: "cover",
  position: "absolute",
  top: 0,
  left: 0,
  transition: "opacity 0.8s ease-in-out",
  opacity: active ? "1" : "0",
}));

const ButtonContainer = styled("div")({
  position: "absolute",
  top: "50%",
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  transform: "translateY(-50%)",
  padding: "0 20px",
});

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <SliderContainer>
      {images.map((src, index) => (
        <ImageSlide key={index} src={src} alt={`Slide ${index}`} active={index === currentIndex} />
      ))}
      <ButtonContainer>
        <IconButton onClick={() => setCurrentIndex((currentIndex - 1 + images.length) % images.length)}>
          <ArrowBackIos style={{ color: "#fff", fontSize: "3rem" }} />
        </IconButton>
        <IconButton onClick={() => setCurrentIndex((currentIndex + 1) % images.length)}>
          <ArrowForwardIos style={{ color: "#fff", fontSize: "3rem" }} />
        </IconButton>
      </ButtonContainer>
    </SliderContainer>
  );
};

export default ImageSlider;
