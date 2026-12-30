import React, {
  Children,
  Fragment,
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { justJumped } from './jumpTo';

const MOTION_KEYS = new Set([
  'initial',
  'animate',
  'exit',
  'transition',
  'whileInView',
  'viewport',
  'whileHover',
  'variants',
  'layoutId',
  'custom',
  '__motionExit',
]);

const TRANSFORM_KEYS = new Set(['x', 'y', 'scale', 'rotate']);

class MotionValue {
  constructor(initial) {
    this.current = initial;
    this.subscribers = new Set();
  }

  get() {
    return this.current;
  }

  set(value) {
    this.current = value;
    this.subscribers.forEach((subscriber) => subscriber(value));
  }

  onChange(subscriber) {
    this.subscribers.add(subscriber);
    subscriber(this.current);
    return () => this.subscribers.delete(subscriber);
  }
}

const isMotionValue = (value) => value instanceof MotionValue;

const EASE_OUT = 'cubic-bezier(0.215, 0.61, 0.355, 1)';

const resolveTransition = (transition = {}) => {
  const nested = Object.values(transition).find((value) => (
    value && typeof value === 'object' && (
      value.duration !== undefined ||
      value.delay !== undefined
    )
  )) || {};

  return {
    duration: transition.duration ?? nested.duration ?? 0.6,
    delay: transition.delay ?? nested.delay ?? 0,
  };
};

const getTransitionMs = (transition = {}) => {
  const resolved = resolveTransition(transition);
  return ((resolved.duration || 0) + (resolved.delay || 0)) * 1000;
};

const withUnit = (value = 0) => (typeof value === 'number' ? `${value}px` : value);

// { opacity, x, y, scale } as CSS. Only opacity and movement: these are cheap for every device.
const toCss = (vars) => {
  const css = {};
  if (vars.opacity !== undefined) css.opacity = String(vars.opacity);
  if (vars.x !== undefined || vars.y !== undefined) css.translate = `${withUnit(vars.x)} ${withUnit(vars.y)}`;
  if (vars.scale !== undefined) css.scale = String(vars.scale);
  return css;
};

const resolveVariant = (state, variants, custom) => {
  if (!state || state === false) return null;
  if (typeof state === 'string') {
    const variant = variants?.[state];
    return typeof variant === 'function' ? variant(custom) : variant;
  }
  return state;
};

const running = new WeakMap(); // the animation each element is playing now

const setElement = (element, vars) => {
  if (element && vars) Object.assign(element.style, toCss(vars));
};

const animateElement = (element, vars, transition) => {
  if (!element || !vars) return;
  const to = toCss(vars);
  const now = getComputedStyle(element);
  const from = Object.fromEntries(Object.keys(to).map((key) => [key, now[key]]));
  running.get(element)?.cancel();
  Object.assign(element.style, to); // the end state stays even where animations are not supported

  const { duration, delay } = resolveTransition(transition);
  if (!duration || !element.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  running.set(element, element.animate([from, to], {
    duration: duration * 1000, delay: delay * 1000, easing: EASE_OUT, fill: 'backwards',
  }));
};

const buildTransform = (values) => {
  const transforms = [];
  if (values.x !== undefined) transforms.push(`translateX(${formatTransformValue(values.x)})`);
  if (values.y !== undefined) transforms.push(`translateY(${formatTransformValue(values.y)})`);
  if (values.scale !== undefined) transforms.push(`scale(${values.scale})`);
  if (values.rotate !== undefined) transforms.push(`rotate(${values.rotate}deg)`);
  return transforms.join(' ');
};

const formatTransformValue = (value) => (typeof value === 'number' ? `${value}px` : value);

const resolveStaticStyle = (style, motionValuesRef) => {
  if (!style) return style;
  const next = {};

  Object.entries(style).forEach(([key, value]) => {
    if (isMotionValue(value)) {
      motionValuesRef.current[key] = value;
      return;
    }
    if (!TRANSFORM_KEYS.has(key)) {
      next[key] = value;
    }
  });

  return next;
};

const applyMotionStyle = (element, values) => {
  if (!element) return;
  const transform = buildTransform(values);
  if (transform) {
    element.style.transform = transform;
  }
};

const createMotionComponent = (Tag) => {
  const MotionComponent = forwardRef(function MotionComponent(props, forwardedRef) {
  const {
    initial,
    animate,
    transition,
    whileInView,
    viewport,
    whileHover,
    variants,
    custom,
    __motionExit,
    style,
    onMouseEnter,
    onMouseLeave,
    ...rest
  } = props;

  const localRef = useRef(null);
  const motionValuesRef = useRef({});
  const baseTransformRef = useRef({});
  const revealedRef = useRef(false);
  const hiddenRef = useRef(false);
  const setRef = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  const domProps = {};
  Object.entries(rest).forEach(([key, value]) => {
    if (!MOTION_KEYS.has(key)) domProps[key] = value;
  });

  const staticStyle = resolveStaticStyle(style, motionValuesRef);

  useEffect(() => {
    const element = localRef.current;
    if (!element) return undefined;

    const unsubscribers = Object.entries(motionValuesRef.current).map(([key, motionValue]) => (
      motionValue.onChange((value) => {
        baseTransformRef.current[key] = value;
        applyMotionStyle(element, baseTransformRef.current);
      })
    ));

    return () => unsubscribers.forEach((unsubscribe) => unsubscribe());
  }, []);

  useEffect(() => {
    const element = localRef.current;
    if (!element) return undefined;

    let observer;

    const run = () => {
      const exitVars = resolveVariant(props.exit, variants, custom);
      if (__motionExit) {
        if (exitVars) animateElement(element, exitVars, transition);
        return;
      }

      const initialVars = resolveVariant(initial, variants, custom);
      const animateVars = resolveVariant(animate, variants, custom);
      const inViewVars = resolveVariant(whileInView, variants, custom);

      // Sections that appear when scrolled to.
      if (inViewVars && !animateVars) {
        // Once shown, always shown: never hide again what the visitor has seen.
        if (revealedRef.current) return;

        observer = new IntersectionObserver(([entry]) => {
          const passed = entry.isIntersecting || entry.boundingClientRect.bottom < 0;
          if (!hiddenRef.current) {
            // First look. On screen already: leave it as it is. Further down: hide it until it is reached.
            hiddenRef.current = !passed;
            if (!passed) setElement(element, initialVars);
          } else if (passed) {
            animateElement(element, inViewVars, justJumped() ? { duration: 0 } : transition);
          }
          if (passed) {
            revealedRef.current = true;
            observer.disconnect();
          }
        }, {
          threshold: viewport?.amount ?? 0.1,
          rootMargin: viewport?.margin ?? '0px',
        });
        observer.observe(element);
        return;
      }

      if (initialVars) setElement(element, initialVars);

      // initial={false} means "start in the final state": nothing to play.
      if (animateVars && initial !== false) {
        animateElement(element, animateVars, transition);
      }
    };

    run();

    return () => {
      if (observer) observer.disconnect();
    };
  }, [__motionExit, animate, custom, initial, props.exit, transition, variants, viewport, whileInView]);

  const handleMouseEnter = (event) => {
    if (whileHover) animateElement(localRef.current, whileHover, { duration: 0.25 });
    onMouseEnter?.(event);
  };

  const handleMouseLeave = (event) => {
    if (whileHover) {
      const target = resolveVariant(animate, variants, custom)
        || resolveVariant(whileInView, variants, custom)
        || {};
      animateElement(localRef.current, target, { duration: 0.25 });
    }
    onMouseLeave?.(event);
  };

  return (
    <Tag
      ref={setRef}
      style={staticStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...domProps}
    />
  );
  });

  MotionComponent.__isGsapMotion = true;
  return MotionComponent;
};

export const Gsap = new Proxy({}, {
  get: (target, tag) => {
    if (!target[tag]) target[tag] = createMotionComponent(tag);
    return target[tag];
  },
});

const toPresenceItems = (children) => (
  Children.toArray(children)
    .filter(Boolean)
    .map((child) => ({
      child,
      key: isValidElement(child) && child.key != null ? child.key : '__default',
      exiting: false,
    }))
);

const markExiting = (node) => {
  if (!isValidElement(node)) return node;

  const childProps = {};
  if (node.props.children) {
    childProps.children = Children.map(node.props.children, markExiting);
  }

  if (node.type?.__isGsapMotion) {
    return cloneElement(node, {
      ...childProps,
      __motionExit: true,
    });
  }

  return cloneElement(node, childProps);
};

const getExitMs = (node) => {
  if (!isValidElement(node)) return 0;

  const ownMs = node.props.exit ? getTransitionMs(node.props.transition) : 0;
  const childMs = Children.toArray(node.props.children)
    .reduce((max, child) => Math.max(max, getExitMs(child)), 0);

  return Math.max(ownMs, childMs);
};

export const GsapPresence = ({ children, mode, onExitComplete }) => {
  const visibleItems = toPresenceItems(children);
  const visibleKeys = new Set(visibleItems.map((item) => item.key));
  const previousItemsRef = useRef(visibleItems);
  const timeoutRef = useRef(null);
  const [exitingItems, setExitingItems] = useState([]);

  useEffect(() => {
    const removedItems = previousItemsRef.current.filter((item) => !visibleKeys.has(item.key));
    previousItemsRef.current = visibleItems;

    if (!removedItems.length) {
      setExitingItems((currentItems) => {
        const nextItems = currentItems.filter((item) => !visibleKeys.has(item.key));
        return nextItems.length === currentItems.length ? currentItems : nextItems;
      });
      return;
    }

    const nextExitingItems = removedItems.map((item) => ({
      ...item,
      child: markExiting(item.child),
      exiting: true,
    }));

    const exitMs = Math.max(...removedItems.map((item) => getExitMs(item.child)), 0);
    setExitingItems(nextExitingItems);

    clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null;
      setExitingItems([]);
      onExitComplete?.();
    }, exitMs + 80);
  }, [children, onExitComplete, visibleItems, visibleKeys]);

  useEffect(() => () => {
    clearTimeout(timeoutRef.current);
  }, []);

  const shouldWait = mode === 'wait' && exitingItems.length > 0;
  return (
    <Fragment>
      {!shouldWait && visibleItems.map((item) => item.child)}
      {exitingItems.map((item) => item.child)}
    </Fragment>
  );
};

export const useGsapMotionValue = (initial) => useMemo(() => new MotionValue(initial), [initial]);

export const useGsapReducedMotion = () => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  return reduced;
};

export const useGsapInView = (ref, options = {}) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const visible = Boolean(entries[0]?.isIntersecting);
      if (visible) setInView(true);
      if (visible && options.once) observer.disconnect();
    }, {
      threshold: options.amount ?? 0.1,
      rootMargin: options.margin ?? '0px',
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.amount, options.margin, options.once, ref]);

  return inView;
};
