import { createTheme } from "@mui/material/styles";
import { palette } from "./palette";
import { elevations } from "./elevations";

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


const primaryButtonStyle = {
  backgroundColor: palette.primary.main,
  color: palette.text.onButtons,
  boxShadow: elevations.shadow1,
  borderRadius: 8,
  textTransform: "none",
  fontWeight: 600,
  transition: "transform 300ms cubic-bezier(0.34, 1.56, 0.64, 1)",
  willChange: "transform",
  "&:hover": {
    backgroundColor: palette.primary.hover,
  },
  "&:active": {
    backgroundColor: palette.primary.pressed,
    transform: "scale(0.95)",
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
    boxSizing: "border-box",
  },
  "&.Mui-disabled": {
    backgroundColor: palette.disabled.fill,
    color: palette.disabled.text,
    boxShadow: "none",
  },
} as const;

const textButtonStyle = {
  color: palette.text.mainHeaders,
  borderRadius: 8,
  textTransform: "none",
  fontWeight: 600,
  backgroundColor: "transparent",
  "&:hover:not(:active)": {
    backgroundColor: palette.primary.background,
    boxShadow: elevations.shadow1,
    borderColor: "transparent",
  },
  "&:active": {
    backgroundColor: palette.primary.background,
    borderColor: "transparent",
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
  },
  "&.Mui-disabled": {
    color: palette.disabled.text,
  },
} as const;

const secondaryButtonStyle = {
  borderColor: palette.outlinesDividers.outlineComponents,
  color: palette.text.body,
  borderRadius: 8,
  textTransform: "none",
  fontWeight: 600,
  borderStyle: "solid",
  borderWidth: 1,
  backgroundColor: "transparent",
  "&:hover": {
    backgroundColor: "transparent",
    borderColor: palette.outlinesDividers.outlineHover,
    color: palette.primary.main,
  },
  "&:active": {
    backgroundColor: palette.generalHoverPress.press,
    borderColor: palette.outlinesDividers.outlinePressed,
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
    color: palette.primary.main,
  },
  "&.Mui-disabled": {
    backgroundColor: palette.disabled.fill,
    borderColor: palette.disabled.outline,
    color: palette.disabled.text,
  },
} as const;

const chipPillFilledStyle = {
  borderRadius: 999,
  backgroundColor: palette.primary.background,
  color: palette.primary.hover,
  fontWeight: 600,
  "&.Mui-disabled": {
    backgroundColor: palette.disabled.fill,
    color: palette.icons.default,
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
  },
};
const chipPillOutlineStyle = {
  borderRadius: 999,
  backgroundColor: "transparent",
  border: `2px solid ${palette.generalHoverPress.hover}`,
  color: palette.primary.hover,
  fontWeight: 600,
  "&.Mui-disabled": {
    borderColor: palette.disabled.outline,
    color: palette.disabled.text,
  },
  "&:hover": {
    backgroundColor: palette.primary.background,
  },
  "&:active": {
    borderColor: palette.primary.main,
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
  },
};
const chipRoundedFilledStyle = {
  borderRadius: 8,
  backgroundColor: palette.primary.background,
  color: palette.primary.hover,
  fontWeight: 600,
  "&.Mui-disabled": {
    backgroundColor: palette.disabled.fill,
    color: palette.icons.default,
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
  },
};
const chipRoundedOutlineStyle = {
  borderRadius: 8,
  backgroundColor: "transparent",
  border: `2px solid ${palette.generalHoverPress.hover}`,
  color: palette.primary.hover,
  fontWeight: 600,
  "&.Mui-disabled": {
    borderColor: palette.disabled.outline,
    color: palette.disabled.text,
  },
  "&:hover": {
    backgroundColor: palette.primary.background,
  },
  "&:active": {
    borderColor: palette.primary.main,
  },
  "&:focus-visible": {
    outline: `2px solid ${palette.primary.focus}`,
  },
};

export const theme = createTheme({
  direction: "rtl",
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: "primary" } as any,
          style: primaryButtonStyle,
        },
        {
          props: { variant: "secondary" } as any,
          style: secondaryButtonStyle,
        },
        {
          props: { variant: "text" } as any,
          style: textButtonStyle,
        },
      ],
    },
    MuiIconButton: {
      variants: [
        {
          props: { variant: "primary" } as any,
          style: primaryButtonStyle,
        },
        {
          props: { variant: "secondary" } as any,
          style: secondaryButtonStyle,
        },
        {
          props: { variant: "text" } as any,
          style: textButtonStyle,
        },
      ],
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        grouped: {
          ...secondaryButtonStyle,
          borderRadius: 0,
          "&:first-of-type": {
            borderStartStartRadius: 8,
            borderEndStartRadius: 8,
            marginLeft: 0,
          },
          "&:last-of-type": {
            borderStartEndRadius: 8,
            borderEndEndRadius: 8,
          },
          "&:hover": {
            backgroundColor: palette.generalHoverPress.hover,
            color: palette.text.body,
          },
          "&:active": {
            backgroundColor: palette.generalHoverPress.press,
            color: palette.primary.main,
          },
          "&.Mui-selected:not(:active)": {
            backgroundColor: palette.primary.items,
            color: palette.primary.main,
          },
        },
      },
    },
    MuiButtonGroup: {
      styleOverrides: {
        grouped: {
          ...secondaryButtonStyle,
          borderRadius: 0,
          "&:first-of-type": {
            borderStartStartRadius: 8,
            borderEndStartRadius: 8,
            marginLeft: 0,
          },
          "&:last-of-type": {
            borderStartEndRadius: 8,
            borderEndEndRadius: 8,
          },
          "&:hover": {
            backgroundColor: palette.generalHoverPress.hover,
            color: palette.text.body,
            borderColor: palette.outlinesDividers.outlineComponents,
          },
          "&:active": {
            backgroundColor: palette.generalHoverPress.press,
            color: palette.primary.main,
          },
        },
      },
    },
    MuiFormHelperText: {
      defaultProps: {
        sx: {
          color: palette.text.helperText,
          textAlign: "right",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",

        InputLabelProps: {
          sx: {
            color: palette.text.placeholder,
            "&.Mui-focused": {
              color: palette.text.color,
            },
            "&.Mui-error": {
              color: palette.error.dark,
            },
            "&.Mui-disabled": {
              color: palette.disabled.text,
            },
          },
        },
      },
      styleOverrides: {
        root: {
          "&:focus-visible": {
            outline: `2px solid ${palette.primary.focus}`,
          },
          "& legend": {
            textAlign: "right",
          },
          borderRadius: 8,
          "& .MuiInputBase-root.Mui-error .MuiInputBase-input": {
            color: palette.error.dark,
          },
          "& .MuiInputBase-root.Mui-error svg": {
            color: palette.error.dark,
          },
          "& .MuiInputBase-root.Mui-disabled svg": {
            color: palette.disabled.outline,
          },
           "& .MuiInputLabel-root": {
            right: "1.5rem",
            left: "auto",
            transformOrigin: "top right",
            "&.MuiInputLabel-shrink": {
              transform: "translate(10px, -50%) scale(0.75)",
            },
          },
          "&:hover": {
            ".MuiInputLabel-root:not(.Mui-error)": {
              color: palette.text.color,
            },
          },
        },
      },
    },
    // Outline
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.outlinesDividers.outlineMain,
          },
          // Hover
          "&:hover:not(.Mui-focused) .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.outlinesDividers.hover,
          },
          // Error
          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.error.main, // red
          },
          // Disabled
          "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.disabled.outline,
          },
        },
        input: {
          "&::placeholder": {
            color: palette.text.body,
          },
          textAlign: "right",
          direction: "rtl",
        },
      },
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          "&.Mui-disabled": {
            backgroundColor: palette.background.disabled,
            color: palette.text.body,
          },
        },
      },
    },
    MuiMenuItem: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          color: palette.text.helperText,
          textAlign: "right",
          direction: "rtl",
          "&.Mui-selected": {
            backgroundColor: palette.primary.items,
            color: palette.text.color,
            fontWeight: "bold",
          },
          "&:hover": {
            backgroundColor: palette.generalHoverPress.hover,
          },
          "&:active:not(.Mui-selected)": {
            backgroundColor: palette.generalHoverPress.press,
            color: palette.text.color,
          },
          "&.Mui-disabled": {
            color: palette.disabled.text,
            backgroundColor: palette.disabled.fill,
          },
        },
      },
    },
    MuiSelect: {
      defaultProps: {
        MenuProps: {
          MenuListProps: {
            sx: {
              paddingTop: 0,
              paddingBottom: 0,
            },
          },
          PaperProps: {
            sx: {
              backgroundColor: palette.background.componentFill,
              mt: "0.5rem",
              pt: 0,
              boxShadow: elevations.shadow2,
            },
          },
        },
      },
      styleOverrides: {
        root: {
          color: palette.text.helperText,
          backgroundColor: palette.background.componentFill,
          "&:hover": {
            backgroundColor: palette.generalHoverPress.hover,
          },
          direction: "rtl",
        },
        icon: {
          left: "1rem",
          right: "auto",
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: palette.primary.main,
          borderRadius: "100%",
          "&.Mui-checked": {
            color: palette.primary.main,
          },
          "&:hover:not(:focus)": {
            borderColor: palette.generalHoverPress.hover,
          },
          "&:active": {
            borderColor: palette.generalHoverPress.press,
          },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: {
          direction: "rtl",
          width: 41,
          height: 21,
          padding: 0,
          "& .MuiSwitch-switchBase": {
            padding: 1,
            transitionDuration: "300ms",
            left: "auto",
            "&.Mui-checked": {
              transform: "translateX(-20px)",
              "&:not(.Mui-disabled) + .MuiSwitch-track": {
                backgroundColor: palette.primary.main,
                opacity: 1,
              },
            },
            "&.Mui-disabled": {
              "& .MuiSwitch-thumb": {
                backgroundColor: palette.background.modals,
              },
            },
          },
          "& .MuiSwitch-thumb": {
            boxShadow: "none",
            backgroundColor: palette.background.componentFill,
            width: 19,
            height: 19,
          },
          "& .MuiSwitch-track": {
            backgroundColor: palette.disabled.fill,
            opacity: 1,
            borderRadius: 21,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        avatar: {
          marginRight: 4,
          marginLeft: 0,
          fontSize: "1.6rem",
          backgroundColor: palette.primary.items,
          color: palette.primary.hover,
        },
        label: {
          paddingRight: 8,
          paddingLeft: 8,
        },
      },
      variants: [
        {
          props: { variant: "pillFilled" } as any,
          style: chipPillFilledStyle,
        },
        {
          props: { variant: "pillOutline" } as any,
          style: chipPillOutlineStyle,
        },
        {
          props: { variant: "roundedFilled" } as any,
          style: chipRoundedFilledStyle,
        },
        {
          props: { variant: "roundedOutline" } as any,
          style: chipRoundedOutlineStyle,
        },
      ],
    },
  },
});