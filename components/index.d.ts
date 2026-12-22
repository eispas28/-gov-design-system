/* ApostilleXpress Design System — component types (documentation, not type-checked).
   Collected from components/<Comp>/<Comp>.d.ts; each component's own file is the same text. */
import * as React from "react";

// ── Logo ──
/** Logo — ApostilleXpress brand asset as an <img>. */
export interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** "mark" = AX monogram, "wordmark" = ApostilleXpress, "gov" = @Gov lockup. */
  kind?: "mark" | "wordmark" | "gov";
  tone?: "color" | "dark" | "white" | "light";
  height?: number;
  /** Path to the assets/logos folder relative to the page. Default "assets/logos". */
  basePath?: string;
  alt?: string;
}
export declare function Logo(props: LogoProps): JSX.Element;

// ── Button ──
export type ButtonVariant = "primary" | "secondary" | "tertiary" | "link" | "link-gray" | "danger" | "outline";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonState = "default" | "hover" | "focused" | "disabled" | "loading";

/**
 * ApostilleXpress Button — Buttons.fig "Buttons/Button" (Primary · Secondary · Tertiary · Link color · Link gray)
 * and "Buttons/Button danger" (set `destructive`). sm 36 / md 40 / lg 44; radius 6 (danger 8).
 * `variant="danger"` is shorthand for destructive primary. `outline` is a legacy hierarchy kept for existing screens.
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Hierarchy. "link" = Figma "Link color". @default "primary" */
  variant?: ButtonVariant;
  /** Use the "Button danger" palette (red) for this hierarchy. */
  destructive?: boolean;
  /** @default "md" */
  size?: ButtonSize;
  /** Square icon-only button (sm 36 / md 40 / lg 44). Pass the icon as leadingIcon or children. */
  iconOnly?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  /** Show the loading spinner in place of the leading icon. */
  loading?: boolean;
  /** Force a visual state (docs/specimens). Normally derived from hover/focus/disabled/loading. */
  state?: ButtonState;
  fullWidth?: boolean;
  disabled?: boolean;
}

export declare function Button(props: ButtonProps): JSX.Element;

/** "Buttons/Button loading icon" — 20 (sm) or 24 (md) spinner in currentColor. */
export declare function ButtonSpinner(props: { size?: 20 | 24 }): JSX.Element;

// ── ButtonGroup ──
export interface ButtonGroupItem {
  label?: string;
  value?: string;
  /** Icon=Leading segment (or Icon=Only with iconOnly). */
  icon?: React.ReactNode;
  /** Icon=Only segment — render the icon alone (label becomes the tooltip / aria-label). */
  iconOnly?: boolean;
  /** Icon=Dot segment — 8px status dot before the label. */
  dot?: boolean;
  /** Dot colour. @default "rgb(23,178,106)" */
  dotColor?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  /** Count badge after the label, e.g. 12. */
  badge?: number | string;
  /** What the count means for screen readers, e.g. "12 new orders". Default: the number. */
  badgeLabel?: string;
}

/**
 * ButtonGroup — connected buttons. Without `value`: action buttons (no selected state).
 * With `value` + `onChange`: pick one option that stays active (grey fill, bold text), e.g. order-status filters.
 */
export interface ButtonGroupProps {
  items: ButtonGroupItem[];
  /** Turns on select mode: value (or label) of the active item. */
  value?: string;
  /** Select mode: called with the new value. Actions mode: called on click (prefer `item.onClick`). */
  onChange?: (value: string) => void;
  /** @default "md" (40px) */
  size?: "sm" | "md" | "lg";
  /** Select mode: stretch to the container width. */
  fullWidth?: boolean;
  /** Actions mode: role="toolbar" — one Tab stop, ArrowLeft/ArrowRight/Home/End move between buttons. Give it a `label`. */
  toolbar?: boolean;
  /** Accessible name for the group, e.g. "Order actions". */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

export declare function ButtonGroup(props: ButtonGroupProps): JSX.Element;


// ── CloseButton ──
/**
 * CloseButton — Buttons.fig "Buttons/Button close X". sm 36 / md 40 / lg 44, radius 8.
 * Use `darkBackground` on teal or midnight surfaces (white icon, 20% white hover).
 */
export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** @default "sm" */
  size?: "sm" | "md" | "lg";
  darkBackground?: boolean;
  /** Force a visual state (docs/specimens). */
  state?: "default" | "hover" | "focused";
  /** Accessible label. @default "Close" */
  label?: string;
}

export declare function CloseButton(props: CloseButtonProps): JSX.Element;

// ── IconButton ──
/**
 * IconButton — square icon-only button (tertiary by default).
 */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The icon node to render. */
  icon: React.ReactNode;
  /** Accessible label (also used as title tooltip). */
  label: string;
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
}

export declare function IconButton(props: IconButtonProps): JSX.Element;

// ── UtilityButton ──
/**
 * UtilityButton — Buttons.fig "Buttons/Button utility". Compact icon-only control.
 * xs = 28px (16px icon) · sm = 32px (20px icon). Padding 6, radius 6.
 */
export interface UtilityButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  /** Accessible label (also used as tooltip title). */
  label?: string;
  /** @default "sm" */
  size?: "xs" | "sm";
  /** @default "secondary" */
  hierarchy?: "secondary" | "tertiary";
  /** Force a visual state (docs/specimens). */
  state?: "default" | "hover" | "focused" | "disabled";
  disabled?: boolean;
}

export declare function UtilityButton(props: UtilityButtonProps): JSX.Element;

// ── PaymentMethod ──
/** PaymentMethod — saved card row (brand chip + masked number). */
export interface PaymentMethodProps {
  brand?: "visa" | "mastercard" | "amex" | "discover";
  last4?: string;
  label?: React.ReactNode;
  selected?: boolean;
  onSelect?: () => void;
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function PaymentMethod(props: PaymentMethodProps): JSX.Element;

// ── Accordion ──
export interface AccordionItem { title: React.ReactNode; content: React.ReactNode; }

/** Accordion — stacked expandable panels. */
export interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: number[];
  multiple?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Accordion(props: AccordionProps): JSX.Element;

// ── Avatar ──
export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

/** Avatar — circular image with initials fallback + status dot. */
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: AvatarSize | number;
  status?: "online" | "busy" | "away" | "offline";
  square?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Avatar(props: AvatarProps): JSX.Element;

/** AvatarGroup — overlapping stack with +N overflow. */
export interface AvatarGroupProps {
  avatars: AvatarProps[];
  max?: number;
  size?: AvatarSize;
  className?: string;
  style?: React.CSSProperties;
}
export declare function AvatarGroup(props: AvatarGroupProps): JSX.Element;

// ── Card ──
/**
 * Card — surface container. Compose with CardHeader/CardBody/CardFooter.
 */
export interface CardProps {
  children?: React.ReactNode;
  /** Inner padding when not composing sub-parts. Default "20px". */
  padding?: string;
  hoverable?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Card(props: CardProps): JSX.Element;

export interface CardHeaderProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function CardHeader(props: CardHeaderProps): JSX.Element;

export interface CardBodyProps { children?: React.ReactNode; padding?: string; className?: string; style?: React.CSSProperties; }
export declare function CardBody(props: CardBodyProps): JSX.Element;

export interface CardFooterProps { children?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function CardFooter(props: CardFooterProps): JSX.Element;

// ── Carousel ──
/** Carousel — slide deck with prev/next and dot indicators. */
export interface CarouselProps {
  slides: React.ReactNode[];
  height?: number;
  /** Autoplay interval in ms (0 = off). */
  auto?: number;
  dark?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Carousel(props: CarouselProps): JSX.Element;

// ── EmptyState ──
/** EmptyState — placeholder for empty lists / no results. */
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function EmptyState(props: EmptyStateProps): JSX.Element;

// ── ListGroup ──
/** ListGroup — bordered vertical list; compose with ListItem. */
export interface ListGroupProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ListGroup(props: ListGroupProps): JSX.Element;

/** ListItem — a row with optional leading media, title/subtitle, trailing. */
export interface ListItemProps {
  leading?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  trailing?: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ListItem(props: ListItemProps): JSX.Element;

// ── Skeleton ──
/** Skeleton — shimmering loading placeholder. */
export interface SkeletonProps {
  variant?: "text" | "rect" | "circle";
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Skeleton(props: SkeletonProps): JSX.Element;

// ── Table ──
export interface TableColumn {
  key: string;
  header: React.ReactNode;
  width?: string | number;
  align?: "left" | "center" | "right";
  /** Custom cell renderer: (value, row) => node. */
  render?: (value: any, row: any) => React.ReactNode;
  /** Header becomes a sort button; Table sets aria-sort. */
  sortable?: boolean;
  /** Help text shown in a tooltip from a "?" button next to the header. */
  help?: string;
  /** Hide this column below 768px. */
  hideOnMobile?: boolean;
  /** Let the cell text wrap (default: no wrap). */
  wrap?: boolean;
}

export interface TableSort { key: string; direction: "asc" | "desc"; }

/**
 * Table — data table from Figma "Table" (Design System 2.0): card header, toolbar, sortable headers,
 * row selection, divider or alternating rows, loading / error / empty states and footer.
 */
export interface TableProps {
  columns: TableColumn[];
  rows: any[];
  rowKey?: string;
  onRowClick?: (row: any) => void;
  /** Card header title (also the table's accessible name). */
  title?: React.ReactNode;
  /** Badge after the title, e.g. <Badge>100 users</Badge>. */
  titleBadge?: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons on the right of the card header. */
  headerActions?: React.ReactNode;
  /** Items for the "⋮" options menu in the card header (Dropdown items). */
  menuItems?: any[];
  /** Accessible name when there is no string title. */
  caption?: string;
  /** Filters bar between header and table (ButtonGroup, SearchBox, Filters button …). */
  toolbar?: React.ReactNode;
  /** Under the table: <TablePagination>, <Pagination> or <TableSelectionBar>. */
  footer?: React.ReactNode;
  /** Row height: sm 52px (Order Overview) · md 72px (two-line cells). Default sm. */
  size?: "sm" | "md";
  /** Row dividers: line (default) or alternating fills. */
  dividers?: "line" | "alternating";
  /** Card border and shadow. Default true. */
  bordered?: boolean;
  /** Adds a checkbox column and a "Select all" header checkbox. */
  selectable?: boolean;
  /** Selected row keys (controlled). */
  selected?: any[];
  onSelectionChange?: (keys: any[]) => void;
  /** Return false for rows that can't be selected (shown muted, checkbox disabled). */
  isRowSelectable?: (row: any) => boolean;
  /** Why a row can't be selected — tooltip and screen-reader text, e.g. "Digital apostilles do not require paper printing." */
  unavailableReason?: string;
  /** Name used in each row checkbox label ("Select …"). Default: first column value. */
  rowLabel?: (row: any) => string;
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  state?: "default" | "loading" | "error" | "empty";
  loadingText?: string;
  errorTitle?: string;
  errorText?: string;
  onRetry?: () => void;
  retryLabel?: string;
  /** Shown when rows is empty, e.g. an <EmptyState>. */
  empty?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Table(props: TableProps): JSX.Element;

/** TableLead — lead cell: avatar / icon / media + title + supporting text. */
export interface TableLeadProps { avatar?: React.ReactNode; icon?: React.ReactNode; media?: React.ReactNode; title: React.ReactNode; subtitle?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function TableLead(props: TableLeadProps): JSX.Element;

/** TableTrend — positive / negative change with arrow. */
export interface TableTrendProps { value: React.ReactNode; direction?: "up" | "down"; label?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function TableTrend(props: TableTrendProps): JSX.Element;

/** TableActions — row icon buttons; every action needs a label. */
export interface TableAction { icon: React.ReactNode; label: string; onClick?: () => void; disabled?: boolean; }
export interface TableActionsProps { actions: TableAction[]; className?: string; style?: React.CSSProperties; }
export declare function TableActions(props: TableActionsProps): JSX.Element;

/** TableSelectionBar — footer while rows are selected. */
export interface TableSelectionBarProps { count: number; label?: React.ReactNode; links?: { label: string; onClick?: () => void }[]; actions?: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function TableSelectionBar(props: TableSelectionBarProps): JSX.Element;

/** TablePagination — "Page X of Y" with Previous / Next. */
export interface TablePaginationProps { page: number; total: number; onChange?: (page: number) => void; className?: string; style?: React.CSSProperties; }
export declare function TablePagination(props: TablePaginationProps): JSX.Element;

// ── Alert ──
/**
 * Alert — inline contextual message matching the Figma Alert component set
 * (Theme × Hierarchy × Variant × Breakpoint = 32 combinations). Each section toggles independently.
 */
export interface AlertButtonAction {
  label: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface AlertProps {
  /** @default "light" */
  theme?: "light" | "dark";
  /** Primary = tinted background; Secondary = neutral background with a colored icon. @default "primary" */
  hierarchy?: "primary" | "secondary";
  /** @default "info" */
  variant?: "info" | "warning" | "error" | "success";
  /** Legacy alias for `variant`. danger → error; brand → info. */
  kind?: "info" | "success" | "warning" | "danger" | "brand";
  /** "auto" uses Mobile metrics below 576px. @default "auto" */
  breakpoint?: "desktop" | "mobile" | "auto";
  /** Heading text. */
  title?: React.ReactNode;
  /** Description; accepts inline formatting (bold lead-in, inline links). */
  description?: React.ReactNode;
  /** Additional content slot (extra paragraphs, lists, links). When `description` and `showAdditionalContent` are both omitted, children are treated as the description (legacy usage). */
  children?: React.ReactNode;
  /** Action label; rendered with the link-button style. */
  actionLabel?: React.ReactNode;
  /** Renders the action as a link to this URL. No default destination. */
  actionHref?: string;
  onAction?: (e: React.MouseEvent) => void;
  /** Main button under the text (DS Button, sm): primary when alone, secondary when secondaryAction is also set. */
  primaryAction?: AlertButtonAction;
  /** Other button (DS Button, sm), shown first: secondary when alone, tertiary when primaryAction is also set. */
  secondaryAction?: AlertButtonAction;
  /** Override the alert-circle icon. */
  icon?: React.ReactNode;
  onDismiss?: () => void;
  /** Accessible label for the close button. @default "Dismiss" */
  dismissLabel?: string;
  /** @default true when `title` is set */
  showHeading?: boolean;
  /** @default true */
  showInfoIcon?: boolean;
  /** @default true when a description is set */
  showDescription?: boolean;
  /** @default true when `actionLabel` is set */
  showAction?: boolean;
  /** @default true when `onDismiss` is set */
  showCloseButton?: boolean;
  /** @default true when the slot has content */
  showAdditionalContent?: boolean;
  /** "stacked" (default): buttons under the text. "inline": buttons beside the text on desktop, under it on mobile. */
  layout?: "stacked" | "inline";
  /** One row: title, description and link run together, with smaller padding. */
  compact?: boolean;
  /** Full-width page banner: square corners, bottom border only, no shadow. */
  banner?: boolean;
  /** With `banner`: keeps the content in line with the page column, e.g. 1200. */
  bannerMaxWidth?: number | string;
  /** Lighter strip along the bottom for supporting details (dates, deadlines, references). */
  footer?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Alert(props: AlertProps): JSX.Element;

// ── Badge ──
export type BadgeColor = "gray" | "brand" | "success" | "warning" | "danger" | "info" | "grayBlue" | "blue" | "indigo" | "purple" | "pink" | "orange";

/**
 * Badge — status / count label. Great for order status chips.
 */
export interface BadgeProps {
  children?: React.ReactNode;
  color?: BadgeColor;
  size?: "sm" | "md" | "lg";
  /** Fully rounded pill shape. @default true. false = 6px "Badge color" shape. */
  pill?: boolean;
  /** Show a leading 6px status dot. */
  dot?: boolean;
  /** Solid fill instead of subtle tint. */
  solid?: boolean;
  /** White fill, #D5D7DA outline, shadow-xs, 6px radius (kit "Badge modern"). */
  modern?: boolean;
  /** 12px icon before / after the label. */
  iconLeading?: React.ReactNode;
  iconTrailing?: React.ReactNode;
  /** Square icon-only badge (replaces label). */
  iconOnly?: React.ReactNode;
  /** Shows a close (x) button. */
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Badge(props: BadgeProps): JSX.Element;

/** BadgeGroup — badge + message in one pill (kit "Badge group": Leading | Trailing). */
export interface BadgeGroupProps {
  /** Text of the inner badge. */
  badge?: React.ReactNode;
  /** Message text. */
  children?: React.ReactNode;
  color?: BadgeColor;
  position?: "leading" | "trailing";
  /** White fill with neutral outline. */
  modern?: boolean;
  /** Trailing arrow-right icon. @default true */
  arrow?: boolean;
  size?: "sm" | "md";
  className?: string;
  style?: React.CSSProperties;
}
export declare function BadgeGroup(props: BadgeGroupProps): JSX.Element;

/** Tag — removable chip (filters, selections). */
export interface TagProps {
  children?: React.ReactNode;
  color?: BadgeColor;
  onRemove?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Tag(props: TagProps): JSX.Element;

// ── NotificationItem ──
/** NotificationItem — a notification row for a bell/inbox panel. */
export interface NotificationItemProps {
  title: React.ReactNode;
  body?: React.ReactNode;
  time?: React.ReactNode;
  type?: "info" | "success" | "warning" | "order";
  avatar?: React.ReactNode;
  unread?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function NotificationItem(props: NotificationItemProps): JSX.Element;

// ── Spinner ──
/** Spinner — indeterminate loading indicator. */
export interface SpinnerProps {
  size?: number;
  thickness?: number;
  color?: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Spinner(props: SpinnerProps): JSX.Element;

/** ProgressBar — determinate progress (0–100). */
export interface ProgressBarProps {
  value?: number;
  height?: number;
  color?: string;
  showLabel?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;

// ── Stepper ──
export interface Step { label: string; description?: string; }

/** Stepper — horizontal order-flow progress (completed/current/upcoming). */
export interface StepperProps {
  steps: Step[];
  /** 0-based index of the active step. */
  current?: number;
  type?: "number" | "dot";
  className?: string;
  style?: React.CSSProperties;
}
export declare function Stepper(props: StepperProps): JSX.Element;

// ── Toast ──
/** Toast — transient notification card (place in a fixed stack container). */
export interface ToastProps {
  kind?: "info" | "success" | "warning" | "danger";
  title?: React.ReactNode;
  children?: React.ReactNode;
  action?: React.ReactNode;
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Toast(props: ToastProps): JSX.Element;

// ── Tooltip ──
/** Tooltip — dark hover/focus label around any child. */
export interface TooltipProps {
  label: React.ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;

// ── Checkbox ──
/** Checkbox — teal when checked; supports indeterminate. */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  checked?: boolean;
  indeterminate?: boolean;
  label?: React.ReactNode;
  size?: "sm" | "md";
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;

// ── Datepicker ──
/** Datepicker — calendar input. Controlled via value (Date|null) + onChange. */
export interface DatepickerProps {
  value?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Datepicker(props: DatepickerProps): JSX.Element;

// ── FileUpload ──
export interface UploadFile {
  name: string;
  size?: string;
  progress?: number;
  status?: "uploading" | "done" | "error";
}

/** FileUpload — dashed dropzone + file list with progress. */
export interface FileUploadProps {
  files?: UploadFile[];
  hint?: string;
  onSelect?: (files: FileList) => void;
  onRemove?: (index: number) => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function FileUpload(props: FileUploadProps): JSX.Element;

// ── FormField ──
/** FormField — label + hint/error wrapper for a control. */
export interface FormFieldProps {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  htmlFor?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function FormField(props: FormFieldProps): JSX.Element;

// ── Input ──
/**
 * Input — single-line text field. Wrap with FormField for label/hint/error.
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  size?: "sm" | "md" | "lg";
  invalid?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}
export declare function Input(props: InputProps): JSX.Element;

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}
export declare function Textarea(props: TextareaProps): JSX.Element;

// ── Radio ──
/** Radio — single radio; group via matching name. */
export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked?: boolean;
  label?: React.ReactNode;
}
export declare function Radio(props: RadioProps): JSX.Element;

export interface RadioOption { label: string; value: string; }
export interface RadioGroupProps {
  name: string;
  value?: string;
  options: (RadioOption | string)[];
  onChange?: (value: string) => void;
  direction?: "row" | "column";
  className?: string;
  style?: React.CSSProperties;
}
export declare function RadioGroup(props: RadioGroupProps): JSX.Element;

// ── RadioGroupItem ──
/** RadioGroupItem — selectable card row: radio/checkbox/icon/card/payment/avatar. */
export interface RadioGroupItemProps {
  type?: "radio" | "checkbox" | "icon" | "card" | "payment" | "avatar";
  size?: "sm" | "md";
  selected?: boolean;
  disabled?: boolean;
  /** Renders the 4px focus ring (static state for specimens). */
  focused?: boolean;
  title?: React.ReactNode;
  /** Inline secondary text next to the title, e.g. "$10/month". */
  subtext?: React.ReactNode;
  supportingText?: React.ReactNode;
  /** Glyph inside the featured-icon square (type "icon" / "card"). */
  icon?: React.ReactNode;
  /** Image URL for type "avatar". */
  avatarSrc?: string;
  /** Short brand label inside the card chip for type "payment", e.g. "VISA". */
  paymentIcon?: React.ReactNode;
  /** Badge node shown at the right of the card body (type "card"). */
  badge?: React.ReactNode;
  price?: React.ReactNode;
  period?: React.ReactNode;
  /** Action links row (type "payment"). */
  actions?: React.ReactNode;
  name?: string;
  value?: string;
  onSelect?: (value?: string) => void;
  className?: string;
  style?: React.CSSProperties;
}
export declare function RadioGroupItem(props: RadioGroupItemProps): JSX.Element;

export interface RadioGroupItemGroupProps {
  options: RadioGroupItemProps[];
  value?: string;
  onChange?: (value?: string) => void;
  type?: RadioGroupItemProps["type"];
  size?: RadioGroupItemProps["size"];
  gap?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function RadioGroupItemGroup(props: RadioGroupItemGroupProps): JSX.Element;

// ── SearchBox ──
export interface SearchResult {
  label: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
}

/** SearchBox — search field with a live results dropdown. */
export interface SearchBoxProps {
  value?: string;
  onChange?: (value: string) => void;
  onSelect?: (result: SearchResult) => void;
  results?: SearchResult[];
  placeholder?: string;
  loading?: boolean;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function SearchBox(props: SearchBoxProps): JSX.Element;

// ── Select ──
/** Select — styled native select with chevron. */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  size?: "sm" | "md";
  invalid?: boolean;
}
export declare function Select(props: SelectProps): JSX.Element;

// ── Switch ──
/** Switch — on/off toggle, teal track when on. */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  checked?: boolean;
  label?: React.ReactNode;
  size?: "sm" | "md";
}
export declare function Switch(props: SwitchProps): JSX.Element;

// ── Divider ──
/** Divider — horizontal/vertical rule, optionally with a centered label. */
export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  label?: React.ReactNode;
  spacing?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Divider(props: DividerProps): JSX.Element;

// ── FeaturedIcon ──
/** FeaturedIcon — colored icon container (empty states, tiles, alerts). */
export interface FeaturedIconProps {
  icon: React.ReactNode;
  color?: "brand" | "gray" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg" | "xl";
  /** "light" soft fill, "outline", or "solid". */
  styleVariant?: "light" | "outline" | "solid";
  square?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function FeaturedIcon(props: FeaturedIconProps): JSX.Element;

// ── Breadcrumb ──
export interface BreadcrumbItem { label: string; href?: string; onClick?: (e: React.MouseEvent) => void; }

/** Breadcrumb — page hierarchy; the last item is the current page. Figma "Breadcrumbs". */
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** Collapse the middle into a "…" button when there are more items than this . */
  maxItems?: number;
  /** Accessible name of the nav. @default "Breadcrumb" */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;

// ── Navbar ──
export interface NavLink { label: React.ReactNode; href?: string; active?: boolean; }

/** Navbar — horizontal top navigation (logo / links / actions). */
export interface NavbarProps {
  brand?: React.ReactNode;
  links?: NavLink[];
  actions?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Navbar(props: NavbarProps): JSX.Element;

// ── Pagination ──
/** Pagination — joined page group with first/prev/next/last, ellipsis, optional "Total N items" and "Items per page". */
export interface PaginationProps {
  /** Current page, 1-based. */
  page: number;
  /** Number of pages. If omitted, computed from totalItems / pageSize. */
  total?: number;
  onChange?: (page: number) => void;
  /** Item count shown as "Total N items" on the left. */
  totalItems?: number;
  /** Selected "Items per page" value. Default 10. */
  pageSize?: number;
  /** Options in the "Items per page" select. Default [10, 20, 50, 100]. */
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  /** Show "Total N items". Default: on when totalItems is given. */
  showTotal?: boolean;
  /** Show "Items per page". Default: on when onPageSizeChange is given. */
  showPageSize?: boolean;
  /** Show first/last page buttons. Default true. */
  showFirstLast?: boolean;
  /** Page numbers shown on each side of the current page. Default 2. */
  siblings?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Pagination(props: PaginationProps): JSX.Element;

// ── SideNav ──
export interface SideNavSubItem {
  id?: string;
  label: string;
  href?: string;
  active?: boolean;
  /** Notification count shown as a pill. */
  badge?: string | number;
}

export interface SideNavItem {
  id?: string;
  label: string;
  /** Built-in portal glyph name ("dashboard", "order-management"), a Bootstrap Icons name (e.g. "folder2"), or a React node. */
  icon?: string | React.ReactNode;
  href?: string;
  active?: boolean;
  badge?: string | number;
  /** Subsections; presence renders a chevron and makes the item expandable. */
  children?: SideNavSubItem[];
}

export interface SideNavGroup {
  /** Uppercase caption above the group (hidden when collapsed). */
  label?: string;
  items: SideNavItem[];
}

export interface SideNavProps {
  groups?: SideNavGroup[];
  /** Collapsed = 80px icon strip; expanded = 257px rail. */
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: (item: SideNavItem | SideNavSubItem, e: React.MouseEvent) => void;
  /** Wordmark shown when expanded. */
  logo?: string;
  /** Mark shown when collapsed. */
  logoMark?: string;
  authority?: string;
  country?: string;
  flag?: string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export declare function SideNav(props: SideNavProps): JSX.Element;

// ── Tabs ──
export interface TabItem {
  label: string;
  value?: string;
  icon?: React.ReactNode;
  /** Render the icon alone (kit's Icon=Only tab button). */
  iconOnly?: boolean;
  badge?: React.ReactNode;
}

/**
 * Tabs — horizontal tab bar from the Tabs Figma kit
 * ("Horizontal tabs": Type × Size × Full width).
 */
export interface TabsProps {
  tabs: TabItem[];
  value?: string;
  onChange?: (value: string) => void;
  /** Kit Type axis. */
  type?: "underline" | "button-gray" | "button-white" | "button-minimal" | "button-border";
  /** Legacy alias: "pill" maps to "button-border". */
  variant?: "underline" | "pill";
  size?: "sm" | "md";
  fullWidth?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;

// ── Drawer ──
/** Drawer (Offcanvas) — side panel sliding over a scrim. Controlled via `open`. */
export interface DrawerProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  side?: "left" | "right";
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Drawer(props: DrawerProps): JSX.Element | null;

// ── Dropdown ──
export interface DropdownItem {
  label?: React.ReactNode;
  /** 16px leading icon. */
  icon?: React.ReactNode;
  /** Keyboard hint shown as a small key chip, e.g. "⌘S". */
  shortcut?: string;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** Checkbox list item (kit Checkbox=True). Menu stays open on click. */
  checkbox?: boolean;
  checked?: boolean;
  divider?: boolean;
  /** Small section label inside the list. */
  header?: string;
}

/**
 * Dropdown — Buttons.fig "Dropdown" (Type Button | Icon | Avatar × Open), "_Dropdown list item", "_Dropdown list header".
 * Panel: 248 wide, radius 8, 8px below trigger. Items: 16px icon, 14/20 semibold, 6px rounded hover, optional shortcut chip.
 */
export interface DropdownProps {
  /** Built-in trigger: secondary button with chevron, 3-dot utility icon, or 40px avatar. @default "button" */
  type?: "button" | "icon" | "avatar";
  /** Custom trigger element (overrides `type`). */
  trigger?: React.ReactNode;
  /** Button trigger text / aria-label for icon & avatar triggers. @default "Account" */
  label?: string;
  /** Leading icon for the button trigger. */
  icon?: React.ReactNode;
  /** Avatar image URL or node for the avatar trigger. */
  avatar?: React.ReactNode | string;
  /** Text list header (kit Type=Header). */
  header?: string;
  /** Custom header content, e.g. an avatar label group (kit Type=Avatar group). */
  headerContent?: React.ReactNode;
  items: DropdownItem[];
  /** Panel alignment. Defaults: left for button trigger, right for icon/avatar. */
  align?: "left" | "right";
  /** @default 248 */
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Dropdown(props: DropdownProps): JSX.Element;

// ── Modal ──
/** Modal — centered dialog over a scrim. Controlled via `open`. */
export interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}
export declare function Modal(props: ModalProps): JSX.Element | null;

// ── NumberStepper ──
/** NumberStepper — minus button, a number field you can type in, plus button (e.g. number of copies). */
export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** @default 0 */
  min?: number;
  /** @default Infinity */
  max?: number;
  /** @default 1 */
  step?: number;
  /** What the number counts, used in the field and button names ("Increase number of copies"). @default "quantity" */
  label?: string;
  /** @default "md" (40px) */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}
export declare function NumberStepper(props: NumberStepperProps): JSX.Element;
