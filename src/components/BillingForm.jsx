import React from "react";

import {
  Paper,
  Typography,
  TextField,
  MenuItem,
  Box,
  Button,
} from "@mui/material";

import Grid from "@mui/material/Grid";

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    height: "42px",
    borderRadius: "4px",
    background: "#FFFFFF",

    "& fieldset": {
      borderColor: "#D9DDE3",
    },

    "&:hover fieldset": {
      borderColor: "#D9DDE3",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#2563EB",
      borderWidth: "1px",
    },
  },

  "& .MuiInputBase-input": {
    fontSize: "14px",
    color: "#111827",
    padding: "11px 14px",

    "&::placeholder": {
      color: "#9CA3AF",
      opacity: 1,
    },
  },

  "& .MuiInputLabel-root": {
    display: "none",
  },
};

const BillingForm = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #E5E7EB",
        borderRadius: "10px",
        background: "#FFFFFF",
        p: "30px",
      }}
    >
      <Typography
        sx={{
          fontSize: "24px",
          fontWeight: 700,
          color: "#111827",
          mb: 4,
        }}
      >
        Review your details
      </Typography>

      <Typography
        sx={{
          fontSize: "18px",
          fontWeight: 600,
          color: "#4B5563",
          mb: 4,
        }}
      >
        Billing Information
      </Typography>

      <Grid container columnSpacing={2.5} rowSpacing={3}>
        
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#353535",
            }}
          >
            Company Name
          </Typography>

          <TextField
            fullWidth
            placeholder="abhigyan"
            sx={inputStyle}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            Email
          </Typography>

          <TextField
            fullWidth
            placeholder="abhigyan.pandey@getreelax.com"
            sx={inputStyle}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            GST Number
            <span
              style={{
                color: "#9CA3AF",
                fontWeight: 400,
              }}
            >
              (Optional)
            </span>
          </Typography>

          <TextField
            fullWidth
            placeholder="GST Number"
            sx={inputStyle}
          />
        </Grid>

        {/* PAN */}
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            PAN Number{" "}
            <span
              style={{
                color: "#9CA3AF",
                fontWeight: 400,
              }}
            >
              (Optional)
            </span>
          </Typography>

          <TextField
            fullWidth
            placeholder="PAN Number"
            sx={inputStyle}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            Premise/House no.
          </Typography>

          <TextField
            fullWidth
            placeholder="Premise/House no."
            sx={inputStyle}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            Street
          </Typography>

          <TextField
            fullWidth
            placeholder="Street"
            sx={inputStyle}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            State
          </Typography>

          <TextField
            select
            fullWidth
            defaultValue=""
            sx={inputStyle}
          >
            <MenuItem value="">
              Select state
            </MenuItem>

            <MenuItem value="Gujarat">
              Gujarat
            </MenuItem>

            <MenuItem value="Maharashtra">
              Maharashtra
            </MenuItem>
          </TextField>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            City
          </Typography>

          <TextField
            select
            fullWidth
            defaultValue=""
            sx={inputStyle}
          >
            <MenuItem value="">
              Select city
            </MenuItem>

            <MenuItem value="Surat">
              Surat
            </MenuItem>

            <MenuItem value="Pune">
              Pune
            </MenuItem>
          </TextField>
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            Country
          </Typography>

          <TextField
            fullWidth
            placeholder="India"
            sx={inputStyle}
          />
        </Grid>

        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 500,
              mb: 1,
              color: "#374151",
            }}
          >
            Pin Code
          </Typography>

          <TextField
            fullWidth
            placeholder="Pincode"
            sx={inputStyle}
          />
        </Grid>
      </Grid>

      <Box
        sx={{
          borderTop: "1px solid #E5E7EB",
          mt: 5,
          pt: 3,
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <Button
          variant="outlined"
          sx={{
            width: "96px",
            height: "42px",
            borderRadius: "4px",
            borderColor: "#D1D5DB",
            color: "#111827",
            fontWeight: 600,
            textTransform: "none",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          sx={{
            width: "132px",
            height: "42px",
            borderRadius: "4px",
            background: "#2563EB",
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "none",

            "&:hover": {
              background: "#1D4ED8",
              boxShadow: "none",
            },
          }}
        >
          Save Details
        </Button>
      </Box>
    </Paper>
  );
};

export default BillingForm;