/** A phone, not a tablet or a laptop with a touch screen. */
export const isPhone = () => matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 600;
