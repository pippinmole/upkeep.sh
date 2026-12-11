import {
  type CSSProperties,
  createElement,
  type ForwardRefExoticComponent,
  forwardRef,
  type RefAttributes,
  type SVGAttributes,
} from "react";

/** Shape elements an icon may contain. */
export type IconElement = "path" | "circle" | "rect" | "ellipse" | "line" | "polyline" | "polygon";

/** An icon's drawing: a flat list of [element, attributes] pairs, lucide compatible. */
export type IconNode = ReadonlyArray<readonly [IconElement, Readonly<Record<string, string>>]>;

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  /** Width and height. Number means px. Default 24. */
  size?: number | string;
  /** Stroke width in viewBox units (24 grid). Default 1.5. */
  strokeWidth?: number | string;
  /** Keep the rendered stroke at `strokeWidth` px at any size. */
  absoluteStrokeWidth?: boolean;
  /** Stroke color. Default currentColor. */
  color?: string;
  /** Accessible name. Renders <title> and sets role="img"; without it the icon is aria-hidden. */
  title?: string;
  /**
   * Draw the icon stroke by stroke (needs `chatcn-icons/draw.css` imported once, or the chatcn
   * theme, which carries the same rules). `"hover"`: when the icon is hovered or focused.
   * `"parent"` (or `true`): when the nearest `button`, `a`, `[role=button]` or
   * `[data-icon-trigger]` is. `"mount"`: once, when it appears. Reduced motion keeps the icon
   * still. Without the prop nothing is added.
   */
  draw?: boolean | IconDraw;
}

/** When an icon draws itself. */
export type IconDraw = "hover" | "parent" | "mount";

export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;

/** Drop-in aliases for code migrating from lucide-react. */
export type LucideIcon = Icon;
export type LucideProps = IconProps;

const toPascal = (name: string): string =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

/**
 * Builds a React icon component from an icon node.
 * `name` is the kebab-case icon name, used for the class `chatcn-icon-<name>` and displayName.
 */
export function createIcon(name: string, iconNode: IconNode): Icon {
  const Component = forwardRef<SVGSVGElement, IconProps>(function ChatcnIcon(
    {
      size = 24,
      strokeWidth = 1.5,
      absoluteStrokeWidth = false,
      color = "currentColor",
      title,
      draw,
      className,
      children,
      ...rest
    },
    ref,
  ) {
    const stroke = absoluteStrokeWidth
      ? (Number(strokeWidth) * 24) / Number.parseFloat(String(size))
      : strokeWidth;
    const labelled = Boolean(title || rest["aria-label"] || rest["aria-labelledby"]);
    const drawMode = draw === true ? "parent" : draw || undefined;
    return createElement(
      "svg",
      {
        ref,
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: stroke,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "data-slot": "icon",
        className: className
          ? `chatcn-icon chatcn-icon-${name} ${className}`
          : `chatcn-icon chatcn-icon-${name}`,
        ...(labelled ? { role: "img" } : { "aria-hidden": true }),
        ...(drawMode ? { "data-draw": drawMode } : null),
        ...rest,
      },
      title ? createElement("title", null, title) : null,
      ...iconNode.map(([tag, attrs], i) =>
        createElement(
          tag,
          drawMode
            ? // Path order is draw order: each path's index staggers it (draw.css caps it at 3).
              { key: i, ...attrs, pathLength: 1, style: { "--ci-i": i } as CSSProperties }
            : { key: i, ...attrs },
        ),
      ),
      children,
    );
  });
  Component.displayName = `${toPascal(name)}Icon`;
  return Component;
}

export const ArrowDownIcon: Icon = createIcon("arrow-down", [
  ["path", { d: "m5.5 12.5 4.73 4.73a2.5 2.5 0 0 0 3.54 0l4.73-4.73" }],
  ["path", { d: "M12 5v9" }],
]);

export const ArrowRightIcon: Icon = createIcon("arrow-right", [
  ["path", { d: "m12.5 18.5 4.73-4.73a2.5 2.5 0 0 0 0-3.54L12.5 5.5" }],
  ["path", { d: "M5 12h9" }],
]);

export const BanIcon: Icon = createIcon("ban", [
  ["path", { d: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0" }],
  ["path", { d: "m7.76 7.76 8.48 8.48" }],
]);

export const BellRingIcon: Icon = createIcon("bell-ring", [
  [
    "path",
    {
      d: "M6 12.53V9.5a6 6 0 0 1 12 0v3.03a2 2 0 0 0 .21.89l.7 1.41A1.5 1.5 0 0 1 17.57 17H6.43a1.5 1.5 0 0 1-1.34-2.17l.7-1.41a2 2 0 0 0 .21-.89",
    },
  ],
  ["path", { d: "M14 20a2.5 2.5 0 0 1-4 0" }],
  ["path", { d: "M2.82 7.04a9.5 9.5 0 0 1 2.82-4.6" }],
  ["path", { d: "M18.36 2.44a9.5 9.5 0 0 1 2.82 4.6" }],
]);

export const BotIcon: Icon = createIcon("bot", [
  ["path", { d: "M7 8h10a3 3 0 0 1 3 3v6.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3" }],
  ["path", { d: "M11.1 4.5a.9.9 0 1 0 1.8 0 .9.9 0 1 0-1.8 0" }],
  ["path", { d: "M9 12.75V15" }],
  ["path", { d: "M15 12.75V15" }],
]);

export const BoxIcon: Icon = createIcon("box", [
  [
    "path",
    {
      d: "m13 2.68 6.57 3.79a2 2 0 0 1 1 1.73v7.6a2 2 0 0 1-1 1.73L13 21.32a2 2 0 0 1-2 0l-6.57-3.79a2 2 0 0 1-1-1.73V8.2a2 2 0 0 1 1-1.73L11 2.68a2 2 0 0 1 2 0",
    },
  ],
  ["path", { d: "M6.25 8.7 11 11.43a2 2 0 0 0 2 0l4.75-2.73" }],
  ["path", { d: "M12 11.7v6.9" }],
]);

export const CheckIcon: Icon = createIcon("check", [
  ["path", { d: "m4.5 12.75 3.23 3.23a2.5 2.5 0 0 0 3.54 0l8.48-8.48" }],
]);

export const ChevronRightIcon: Icon = createIcon("chevron-right", [
  ["path", { d: "m9.25 18 4.23-4.23a2.5 2.5 0 0 0 0-3.54L9.25 6" }],
]);

export const CircleCheckIcon: Icon = createIcon("circle-check", [
  ["path", { d: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0" }],
  ["path", { d: "m8 12.25 1.51 1.51a1.75 1.75 0 0 0 2.48 0l4.26-4.26" }],
]);

export const CircleXIcon: Icon = createIcon("circle-x", [
  ["path", { d: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0" }],
  ["path", { d: "m9 9 6 6" }],
  ["path", { d: "m15 9-6 6" }],
]);

export const CopyIcon: Icon = createIcon("copy", [
  [
    "path",
    {
      d: "M11.5 9h7a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 9 18.5v-7A2.5 2.5 0 0 1 11.5 9",
    },
  ],
  ["path", { d: "M6 15h-.5A2.5 2.5 0 0 1 3 12.5v-7A2.5 2.5 0 0 1 5.5 3h7A2.5 2.5 0 0 1 15 5.5V6" }],
]);

export const EyeIcon: Icon = createIcon("eye", [
  [
    "path",
    {
      d: "M2.77 11.36a10.19 10.19 0 0 1 18.46 0 1.5 1.5 0 0 1 0 1.28 10.19 10.19 0 0 1-18.46 0 1.5 1.5 0 0 1 0-1.28",
    },
  ],
  ["path", { d: "M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0" }],
]);

export const GithubIcon: Icon = createIcon("github", [
  [
    "path",
    {
      d: "M9.75 21.25v-3.5C6.5 17 4.5 14.75 4.5 11c0-1.25.35-2.4 1-3.35L5.25 3.5 9 5.4c1-.25 2-.4 3-.4s2 .15 3 .4l3.75-1.9-.25 4.15c.65.95 1 2.1 1 3.35 0 3.75-2 6-5.25 6.75v3.5",
    },
  ],
  ["path", { d: "M9.75 19.25c-3 1-3.5-1.5-5.5-1.5" }],
]);

export const HistoryIcon: Icon = createIcon("history", [
  ["path", { d: "M5.49 17.46A8.5 8.5 0 1 0 6.54 5.49" }],
  ["path", { d: "m8.21 8.65-2.94-.26a2 2 0 0 1-1.82-2.16l.26-2.94" }],
  ["path", { d: "M12 8v3.14a1.5 1.5 0 0 0 .74 1.29L15 13.75" }],
]);

export const KeyRoundIcon: Icon = createIcon("key-round", [
  ["path", { d: "M9.25 8.75a6 6 0 1 0 12 0 6 6 0 1 0-12 0" }],
  ["path", { d: "m11 13-7.75 7.75" }],
  ["path", { d: "m5.75 18.25 2 2" }],
  ["path", { d: "M16 7.25a.75.75 0 1 0 1.5 0 .75.75 0 1 0-1.5 0" }],
]);

export const MenuIcon: Icon = createIcon("menu", [
  ["path", { d: "M4 6h16" }],
  ["path", { d: "M4 12h16" }],
  ["path", { d: "M4 18h16" }],
]);

export const NetworkIcon: Icon = createIcon("network", [
  [
    "path",
    {
      d: "M10.75 3h2.5A1.75 1.75 0 0 1 15 4.75v2a1.75 1.75 0 0 1-1.75 1.75h-2.5A1.75 1.75 0 0 1 9 6.75v-2A1.75 1.75 0 0 1 10.75 3",
    },
  ],
  [
    "path",
    {
      d: "M4.25 15.5h2.5a1.75 1.75 0 0 1 1.75 1.75v2.5a1.75 1.75 0 0 1-1.75 1.75h-2.5a1.75 1.75 0 0 1-1.75-1.75v-2.5a1.75 1.75 0 0 1 1.75-1.75",
    },
  ],
  [
    "path",
    {
      d: "M17.25 15.5h2.5a1.75 1.75 0 0 1 1.75 1.75v2.5a1.75 1.75 0 0 1-1.75 1.75h-2.5a1.75 1.75 0 0 1-1.75-1.75v-2.5a1.75 1.75 0 0 1 1.75-1.75",
    },
  ],
  ["path", { d: "M5.5 12.75a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5" }],
]);

export const RefreshCwIcon: Icon = createIcon("refresh-cw", [
  ["path", { d: "M4.37 13.34A7.76 7.76 0 0 1 14.9 4.81" }],
  ["path", { d: "m13.89 7.95 2.56-1.08a1.88 1.88 0 0 0 .99-2.47l-1.09-2.55" }],
  ["path", { d: "M19.63 10.66A7.76 7.76 0 0 1 9.1 19.19" }],
  ["path", { d: "m10.11 16.05-2.56 1.08a1.88 1.88 0 0 0-.99 2.47l1.09 2.55" }],
]);

export const ShieldAlertIcon: Icon = createIcon("shield-alert", [
  [
    "path",
    {
      d: "m13.63 3.31 5.02 1.73A2 2 0 0 1 20 6.93v5.32C20 17 16.5 20 12 21.5 7.5 20 4 17 4 12.25V6.93a2 2 0 0 1 1.35-1.89l5.02-1.73a5 5 0 0 1 3.26 0",
    },
  ],
  ["path", { d: "M12 7.75v4.75" }],
  ["path", { d: "M12 16h.01" }],
]);

export const SquareTerminalIcon: Icon = createIcon("square-terminal", [
  ["path", { d: "M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3" }],
  ["path", { d: "m7.5 8.75 1.87 1.87a1.25 1.25 0 0 1 0 1.76L7.5 14.25" }],
  ["path", { d: "M12.5 15.25h4" }],
]);

export const WrapTextIcon: Icon = createIcon("wrap-text", [
  ["path", { d: "M3 6h18" }],
  ["path", { d: "M3 12h15a3 3 0 0 1 0 6h-1.5" }],
  ["path", { d: "m15 15.5-1.62 1.62a1.25 1.25 0 0 0 0 1.76L15 20.5" }],
  ["path", { d: "M3 18h5.5" }],
]);
