import React from "react";
import { Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import Header from "../components/Shared/Header";



const services = [
  { img: "/assets/Nutrition.png", title: "NUTRITION" },
  { img: "/assets/Health.png", title: "HEALTH" },
  { img: "/assets/Anganwadi_logo.png", title: "ANGANWADI" },
  { img: "/assets/education.png", title: "EDUCATION" },
  { img: "/assets/training-icon.png", title: "TRAINING" },
];

const SectionContainer = styled("div")({
  textAlign: "center",
  color: "#fff",
  backgroundColor: "#353E43",
  padding: "40px 20px",
});

const ServiceIcon = styled("div")({
  width: "120px",
  height: "120px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#808080",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  transition: "transform 0.3s ease-in-out",
  "&:hover": {
    transform: "scale(1.1)",
  },
});

const ServiceImage = styled("img")({
  width: "80px",
  height: "80px",
  borderRadius: "50%",
});

const ServiceTitle = styled(Typography)({
  marginTop: "10px",
  fontWeight: "bold",
  fontSize: "16px",
  color: "#ffff00",
});

const Service = () => {
  return (
    <>
      <SectionContainer>
        <Typography variant="h5" fontWeight="bold">
          Our Services
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: "800px", margin: "10px auto" }}>
          Integrated Child Development Services (ICDS) scheme is the world’s largest
          community-based program. Tamil Nadu has a long history of providing organized services 
          through various programs with special emphasis on nutrition, preschool education, 
          health, and personal hygiene of children up to the age of 6 years, Adolescent Girls, 
          pregnant and lactating mothers.
        </Typography>

        <Grid container spacing={3} justifyContent="center" sx={{ marginTop: "30px" }}>
          {services.map((service, index) => (
            <Grid item key={index}>
              <ServiceIcon>
                <ServiceImage src={service.img} alt={service.title} />
              </ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
            </Grid>
          ))}
        </Grid>
        <Typography variant="h5" fontWeight="bold" sx={{ marginTop: "100px" }}>
  Integrated Child Development Services
</Typography>
<Typography variant="body1" sx={{ maxWidth: "800px", margin: "10px auto" }}>
Integrated Child Development Services Scheme is the centre place to improve the Nutritional status of beneficiary by adapting life cycle approach for intervening sustainable growth strengthen with continuum of care and focus on critical periods of nutritional vulnerability.
<br />
<br />
The Integrated Child Development Services Scheme was launched in India in the year 1975 on the 106th birth anniversary of Mahatma Gandhi with 33 Projects which was designed as a befitting tribute to him. Three Projects namely Chennai (Urban). Nilakottai (Rural) and Thall (Tribal) were started in Tamil Nadu. Now the scheme is being implemented in all the Districts. The broad framework of our State policy is to achieve the specific goal of "Malnutrition free Tamil Nadu".
</Typography>


      </SectionContainer>
    </>
  );
};

export default Service;
