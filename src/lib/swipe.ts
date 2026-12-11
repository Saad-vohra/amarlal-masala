/**
 * Shared mobile swipe-carousel classes.
 *
 * Add `swipeRow` to a product list (<ul>) and `swipeItem` to each <li>.
 * Below 640px the list becomes a native horizontal scroller with snap points,
 * bleeding to the screen edges (the page container has 20px side padding),
 * so ~1.6 cards show and the next one peeks in. From 640px up these classes
 * do nothing, so each list keeps its existing grid layout.
 */
export const swipeRow =
  "max-sm:no-scrollbar max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:items-stretch max-sm:gap-3.5 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:scroll-px-5 max-sm:px-5 max-sm:pb-3";

export const swipeItem = "max-sm:w-[56vw] max-sm:max-w-[240px] max-sm:shrink-0 max-sm:snap-start";
