export const headerVarient = {
  hidden: {
    y: -100,
    opacity: 0.7,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      delay: 0.5,
      duration: 1,
    },
  },
};

export const slideIn = (direction, type, delay, duration) => {
  let x = 0;
  let y = 0;

  switch (direction) {
    case "left":
      x = "-100%";
      break;
    case "right":
      x = "100%";
      break;
    case "up":
      y = "100%";
      break;
    case "down":
      y = "-100%";
      break;
    case "left-top":
      x = "-100%";
      y = "-100%";
      break;
    case "right-top":
      x = "100%";
      y = "-100%";
      break;
    case "left-bottom":
      x = "-100%";
      y = "100%";
      break;
    case "right-bottom":
      x = "100%";
      y = "100%";
      break;
    default:
      x = 0;
      y = 0;
  }

  return {
    hidden: {
      x,
      y,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type,
        delay,
        duration,
        ease: "easeOut",
      },
    },
  };
};

export const staggerContainer = (staggerChildren, delayChildren) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const textVariant = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      ease: "easeIn",
    },
  },
};
export const flipIn = (
  axis = "y",
  type = "tween",
  delay = 0,
  duration = 0.8
) => ({
  hidden: {
    rotateY: axis === "y" ? 180 : 0,
    rotateX: axis === "x" ? 180 : 0,
    opacity: 0,
  },
  show: {
    rotateY: 0,
    rotateX: 0,
    opacity: 1,
    transition: {
      type,
      delay: parseFloat(delay),
      duration,
      ease: "easeInOut",
    },
  },
});

export const fadeIn = (direction, type, delay, duration) => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? "-100" : direction === "right" ? "100" : 0,
    y: direction === "up" ? "-100" : direction === "down" ? "100" : 0,
  },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type,
      delay: parseFloat(delay),
      duration,
      ease: "easeInOut",
    },
  },
});
export const countUp = (start, end, delay = 0.5, duration = 2) => ({
  hidden: {
    opacity: 0,
    number: start, // Start from the given number
  },
  show: {
    opacity: 1,
    number: end, // End at the given number
    transition: {
      delay: parseFloat(delay),
      duration,
      ease: "easeInOut",
      type: "spring", // Can change this to any transition type you prefer
      onUpdate: (latest) => {
        // Update number during the transition
        // setCount(Math.floor(latest.number));
      },
    },
  },
});

export const zoomIn = (delay, duration) => ({
  hidden: {
    scale: 0,
    opacity: 0,
  },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "tween",
      delay,
      duration,
      ease: "easeOut",
    },
  },
});

export const footerVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 140,
    },
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
      delay: 0.5,
    },
  },
};

export const staggerChildren = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.6,
    },
  },
};

export const getMenuStyles = (menuOpened) => {
  if (document.documentElement.clientWidth <= 991) {
    return { right: !menuOpened && "-100%" };
  }
};
