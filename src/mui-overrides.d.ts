declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    primary: true;
    secondary: true;
    text: true;
  }
}

declare module "@mui/material/IconButton" {
  interface IconButtonOwnProps {
    variant?: "primary" | "secondary" | "text";
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsVariantOverrides {
    pillFilled: true;
    pillOutline: true;
    roundedFilled: true;
    roundedOutline: true;
  }
}
