export const figmaTokens = {
  color: {
    element: {
      primary: "#101010",
      secondary: "#54585c",
      tertiary: "#abafb2",
      inverse: "#ffffff",
      accent: "#2d5943",
      dividerPrimary: "rgba(24, 24, 24, 0.15)",
      dividerAccent: "rgba(45, 89, 67, 0.4)",
      dividerInverse: "rgba(255, 255, 255, 0.2)"
    },
    container: {
      primary: "#ffffff",
      secondary: "#f6f5f4",
      tertiary: "#f0efed",
      inverse: "#181818",
      accent: "#142a20",
      accentOpacity: "rgba(146, 214, 169, 0.15)",
      opacity: "rgba(255, 255, 255, 0.1)"
    }
  },
  padding: {
    desktop: {
      zero: 0,
      "5xs": 2,
      "4xs": 4,
      "3xs": 6,
      "2xs": 8,
      xs: 12,
      s: 16,
      m: 20,
      l: 24,
      xl: 28,
      "2xl": 32,
      "3xl": 40,
      "4xl": 80
    },
    tablet: {
      zero: 0,
      "5xs": 2,
      "4xs": 4,
      "3xs": 6,
      "2xs": 8,
      xs: 10,
      s: 14,
      m: 18,
      l: 20,
      xl: 24,
      "2xl": 28,
      "3xl": 32,
      "4xl": 64
    },
    mobile: {
      zero: 0,
      "5xs": 2,
      "4xs": 4,
      "3xs": 6,
      "2xs": 8,
      xs: 10,
      s: 12,
      m: 16,
      l: 18,
      xl: 20,
      "2xl": 24,
      "3xl": 28,
      "4xl": 56
    }
  },
  corner: {
    desktop: {
      zero: 0,
      xs: 4,
      s: 8,
      m: 12,
      l: 16,
      xl: 20,
      "2xl": 24,
      "3xl": 40,
      "4xl": 60,
      "5xl": 160,
      circle: 1000
    },
    tablet: {
      zero: 0,
      xs: 4,
      s: 8,
      m: 12,
      l: 16,
      xl: 18,
      "2xl": 20,
      "3xl": 32,
      "4xl": 32,
      "5xl": 80,
      circle: 1000
    },
    mobile: {
      zero: 0,
      xs: 4,
      s: 8,
      m: 12,
      l: 16,
      xl: 18,
      "2xl": 20,
      "3xl": 24,
      "4xl": 32,
      "5xl": 60,
      circle: 1000
    }
  },
  typography: {
    families: {
      display: "Libertinus Sans",
      body: "Onest",
      logo: "Allura"
    },
    tracking: {
      head: "-4%",
      body: "-2%",
      compact: "-1%"
    },
    size: {
      desktop: {
        h1: 56,
        h2: 44,
        h3: 28,
        h4: 20,
        s1: 17,
        s2: 14,
        s3: 13,
        t1: 18,
        t2: 16,
        t3: 14
      },
      tablet: {
        h1: 48,
        h2: 40,
        h3: 26,
        h4: 20,
        s1: 17,
        s2: 14,
        s3: 12,
        t1: 17,
        t2: 15,
        t3: 13
      },
      mobile: {
        h1: 32,
        h2: 28,
        h3: 22,
        h4: 17,
        s1: 16,
        s2: 14,
        s3: 12,
        t1: 17,
        t2: 15,
        t3: 13
      }
    },
    lineHeight: {
      desktop: {
        h1: 60,
        h2: 52,
        h3: 40,
        h4: 28,
        s1: 24,
        s2: 20,
        s3: 16,
        t1: 32,
        t2: 28,
        t3: 20
      },
      tablet: {
        h1: 44,
        h2: 44,
        h3: 36,
        h4: 24,
        s1: 22,
        s2: 18,
        s3: 16,
        t1: 28,
        t2: 26,
        t3: 18
      },
      mobile: {
        h1: 36,
        h2: 32,
        h3: 28,
        h4: 24,
        s1: 22,
        s2: 18,
        s3: 16,
        t1: 26,
        t2: 26,
        t3: 18
      }
    },
    fixedStyles: {
      logo: {
        family: "Allura",
        weight: 400,
        size: 24,
        lineHeight: "normal",
        tracking: "-2%"
      },
      h5: {
        family: "Onest",
        weight: 500,
        size: 32,
        lineHeight: "normal",
        tracking: "-2%"
      }
    }
  },
  gradients: {
    blue: {
      type: "GRADIENT_LINEAR",
      stops: [
        { position: 0, color: "#101414" },
        { position: 1, color: "#2f4543" }
      ],
      transform: [
        [0.4326, 0.3684, 0.1292],
        [-0.3684, 0.3388, 0.5197]
      ]
    },
    blueLight: {
      type: "GRADIENT_LINEAR",
      stops: [
        { position: 0, color: "#143033" },
        { position: 1, color: "#4d7e80" }
      ],
      transform: [
        [0.6476, 0.2346, 0.022],
        [-0.6006, 0.6476, 0.4796]
      ]
    }
  },
  referenceFrames: {
    desktop: 1440,
    tablet: 744,
    mobile: 390
  }
} as const;

export type FigmaTokens = typeof figmaTokens;
