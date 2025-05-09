import React from "react";
import { Box, Grid, Typography, Divider } from "@mui/material";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import WomanIcon from "@mui/icons-material/Woman";
import PersonIcon from "@mui/icons-material/Person";
import ApartmentIcon from "@mui/icons-material/Apartment";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

const steps = [
  {
    title: "Beneficiaries",
    icon: <ChildCareIcon sx={{ fontSize: 50 }} />,
    description:
      "The beneficiaries are children in the age group of 0-6 years, pregnant women and lactating mothers.",
  },
  {
    title: "AWW",
    icon: <WomanIcon sx={{ fontSize: 50 }} />,
    description:
      "Anganwadi workers (AWW) are community-based frontline workers, selected from within the local community.",
  },
  {
    title: "Supervisor",
    icon: <PersonIcon sx={{ fontSize: 50 }} />,
    description:
      "Supervisor has the responsibility of supervising AWW and guiding them in planning & organizing delivery of ICDS services.",
  },
  {
    title: "CDPO",
    icon: <ApartmentIcon sx={{ fontSize: 50 }} />,
    description:
      "Overall incharge of an ICDS project (150AWCs) supported by a team 4-5 supervisors.",
  },
  {
    title: "Centre/State",
    icon: <AccountBalanceIcon sx={{ fontSize: 50 }} />,
    description:
      "Centre and State collect data provided by the ICDS workers to analyse and improve the ICDS Services.",
  },
];

const Contact= () => {
  return (
    <Box sx={{ px: 4, py: 8, backgroundColor: "#f9f9f9" }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ color: "#1565c0", fontWeight: "bold" }}
      >
        How Anganwadi Works?
      </Typography>
      <Typography
        variant="body1"
        align="center"
        maxWidth="md"
        sx={{ mx: "auto", mb: 6 }}
      >
        At first Anganwadi workers (AWW) take the survey of locality to find the
        beneficiaries. They make a report of that survey and send it to the
        self-help groups. Which provide AWW the required nutrition supply. At
        the end of the month AWW make a report of how much nutrition, what
        nutrition, to whom, of what category and send it to the supervisor.
        Same, the self-help groups create a report of how much, what nutrition
        was demanded by the AWW and send it to the supervisor. Supervisor
        crosschecks the reports to find any possible error and then send it to
        the CDPO and CDPO send it to the State Directorate. All of this is done
        manually through paper work.
      </Typography>

      <Grid
        container
        spacing={4}
        justifyContent="center"
        alignItems="flex-start"
      >
        {steps.map((step, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={2.4}
            key={index}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {step.icon}
            <Typography variant="h6" sx={{ fontWeight: "bold", mt: 2 }}>
              {step.title}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              {step.description}
            </Typography>
          </Grid>
        ))}
      </Grid>

      {/* Timeline dots */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          mt: 6,
          px: { xs: 4, md: 8 },
        }}
      >
        {/* {steps.map((_, i) => (
          <Box
            key={i}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#1565c0",
            }}
          />
        ))} */}
      </Box>

      {/* Bottom line
      <Divider
        sx={{
          mt: 2,
          borderBottomWidth: 2,
          borderColor: "#1565c0",
        }}
      /> */}
    </Box>
  );
};

export default Contact;
