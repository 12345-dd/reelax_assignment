import React from "react";

import {
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Radio,
  IconButton,
} from "@mui/material";

import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import walletIcon from "../assets/wallet.svg";
import couponIcon from "../assets/coupon.svg";
import arrowcircleIcon from "../assets/arrowwithcircle.svg"

const OrderSummary = () => {
  return (
    <>
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E5E7EB",
          borderRadius: "10px",
          background: "#FFFFFF",
          p: "20px",
          mb: 2,
        }}
      >
        <Typography
          sx={{
            fontSize: "22px",
            fontWeight: 700,
            color: "#111827",
            mb: 2.5,
          }}
        >
          Order Summary
        </Typography>

        <Box
          sx={{
            border: "1px solid #DCE8FF",
            borderRadius: "6px",
            p: "18px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "28px",
                    fontWeight: 700,
                    color: "#111827",
                    lineHeight: 1,
                  }}
                >
                  &#8377;4,999
                </Typography>

                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "#6B7280",
                    ml: 0.5,
                    mt: 1,
                  }}
                >
                  /month
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontSize: "12px",
                  color: "#6B7280",
                  mt: 1,
                }}
              >
                Includes 5,000 credits/mo.
              </Typography>
            </Box>

            <Box textAlign="right">
              <Typography
                sx={{
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "#2563EB",
                  letterSpacing: "0.4px",
                  mb: 0.5,
                }}
              >
                SELECTED PLAN
              </Typography>

              <Typography
                sx={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                Startup
              </Typography>
            </Box>
          </Box>
        </Box>

            <Button
              fullWidth
              variant="outlined"
              sx={{
                mt: 2,
                height: "38px",
                backgroundColor:"#4378FF0D",
                borderRadius: "999px",
                borderColor: "#BFD3FF",
                color: "#2563EB",
                fontWeight: 600,
                fontSize: "13px",
                textTransform: "none",

                "&:hover": {
                  borderColor: "#2563EB",
                  background: "#F8FAFF",
                },
              }}
            >
              <Box
                component="img"
                src={arrowcircleIcon}
                alt="arrow"
                sx={{
                  width: 14,
                  height: 14,
                  mr: 1,
                }}
              />

              Upgrade to Growth Plan
            </Button>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid #E5E7EB",
          borderRadius: "10px",
          background: "#FFFFFF",
          p: "20px",
        }}
      >
        <Box
          sx={{
            border: "1px solid #E5E7EB",
            borderRadius: "6px",
            p: "14px",
            mb: 1.5,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Box
              component="img"
              src={walletIcon}
              alt="wallet"
              sx={{
                width: 16,
                height: 16,
                mt: "2px",
              }}
            />

            <Box>
              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                  lineHeight: 1.2,
                }}
              >
                Wallet Balance
              </Typography>

              <Typography
                sx={{
                  fontSize: "11px",
                  color: "#6B7280",
                  mt: 0.3,
                }}
              >
                &#8377;500.00 available
              </Typography>
            </Box>
          </Box>

          <Button
            variant="outlined"
            sx={{
              minWidth: "70px",
              height: "34px",
              borderRadius: "4px",
              borderColor: "#D1D5DB",
              color: "#2563EB",
              fontWeight: 600,
              fontSize: "13px",
              textTransform: "none",
            }}
          >
            Apply
          </Button>
        </Box>

        <Box
          sx={{
            border: "1px solid #E5E7EB",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              px: "14px",
              py: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #E5E7EB",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                component="img"
                src={couponIcon}
                alt="coupon"
                sx={{
                  width: 16,
                  height: 16,
                }}
              />

              <Typography
                sx={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                Apply Coupon
              </Typography>
            </Box>

            <IconButton
              size="small"
              sx={{
                p: 0,
              }}
            >
              <KeyboardArrowUpIcon
                sx={{
                  fontSize: 18,
                  color: "#6B7280",
                }}
              />
            </IconButton>
          </Box>

          <Box
            sx={{
              p: "14px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: 1,
                mb: 1.5,
              }}
            >
              <TextField
                fullWidth
                size="small"
                placeholder="Enter coupon code"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "36px",
                    borderRadius: "4px",

                    "& fieldset": {
                      borderColor: "#D1D5DB",
                    },
                  },

                  "& .MuiInputBase-input": {
                    fontSize: "13px",
                  },
                }}
              />

              <Button
                variant="outlined"
                sx={{
                  minWidth: "70px",
                  height: "36px",
                  borderRadius: "4px",
                  borderColor: "#D1D5DB",
                  color: "#2563EB",
                  fontWeight: 600,
                  fontSize: "13px",
                  textTransform: "none",
                }}
              >
                Apply
              </Button>
            </Box>

            <Box
              sx={{
                border: "1px solid #2563EB",
                borderRadius: "4px",
                p: "10px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  WELCOME20
                </Typography>

                <Typography
                  sx={{
                    fontSize: "10px",
                    color: "#9CA3AF",
                  }}
                >
                  20% off on your first month
                </Typography>
              </Box>

              <Radio checked sx={{ p: 0 }} />
            </Box>

            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: "4px",
                p: "10px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  ANNUAL50
                </Typography>

                <Typography
                  sx={{
                    fontSize: "10px",
                    color: "#9CA3AF",
                  }}
                >
                  50% off on annual plans
                </Typography>
              </Box>

              <Radio sx={{ p: 0 }} />
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: 2.5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 1.5,
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                color: "#6B7280",
              }}
            >
              Subtotal
            </Typography>

            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#111827",
              }}
            >
              &#8377;14,999.00
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Typography
              sx={{
                fontSize: "14px",
                color: "#6B7280",
              }}
            >
              Tax (18% GST)
            </Typography>

            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#111827",
              }}
            >
              &#8377;1,079.64
            </Typography>
          </Box>

          {/* TOTAL */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#111827",
              }}
            >
              Total due today
            </Typography>

            <Typography
              sx={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#2563EB",
              }}
            >
              16,078.64
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="contained"
            sx={{
              height: "42px",
              borderRadius: "4px",
              background: "#2563EB",
              fontSize: "14px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "none",

              "&:hover": {
                background: "#1D4ED8",
                boxShadow: "none",
              },
            }}
          >
            Proceed to Payment
          </Button>
        </Box>
      </Paper>
    </>
  );
};

export default OrderSummary;